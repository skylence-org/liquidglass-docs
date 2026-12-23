import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core'
import { GlassSearch, type GlassSearchItem } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLS = 13
const ROWS = 7
const CELL = 40

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number): number => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/**
 * The backdrop: the stage's own colour and a fine grid in the middle of it, each cell drawing its top and left
 * line, fainter towards the edge. Colours come from the stage, so the grid follows the theme. Any image or
 * canvas of yours can take its place.
 */
function paint(canvas: HTMLCanvasElement): void {
  const dpr = window.devicePixelRatio
  const { width, height } = canvas.getBoundingClientRect()
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  const style = getComputedStyle(canvas)
  ctx.scale(dpr, dpr)
  ctx.fillStyle = style.backgroundColor
  ctx.fillRect(0, 0, width, height)
  const left = Math.round((width - COLS * CELL) / 2)
  const top = Math.round((height - ROWS * CELL) / 2)
  for (let i = 0; i < COLS * ROWS; i++) {
    const col = i % COLS
    const row = Math.floor(i / COLS)
    ctx.globalAlpha = fade(col, row)
    ctx.fillStyle = style.color
    ctx.fillRect(left + col * CELL, top + row * CELL, CELL, 1)
    ctx.fillRect(left + col * CELL, top + row * CELL, 1, CELL)
  }
}

/** Paints the grid now, and again at a new size or a theme change; the glass draws again. Returns what stops it. */
function keepPainted(canvas: HTMLCanvasElement): () => void {
  const repaint = (): void => {
    paint(canvas)
  }
  repaint()
  const resize = new ResizeObserver(repaint)
  resize.observe(canvas)
  const theme = new MutationObserver(repaint)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => {
    resize.disconnect()
    theme.disconnect()
  }
}

const PAGES = [
  { value: 'pricing', label: 'Pricing' },
  { value: 'status', label: 'Status' },
]

// `name` is the field's name in a form: the text goes with the form as an input's does. Enter on a
// highlighted result runs `[action]`; with none highlighted, here "billing", it submits the form. A layer's
// `icon` is a template, since it stands in several places at once.
@Component({
  selector: 'app-search-form',
  imports: [GlassSearch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #pagesIcon>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 2h9l5 5v15H5ZM14 2v5h5" />
      </svg>
    </ng-template>

    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <p role="status" class="absolute top-5 h-5 text-ui text-muted-foreground">{{ sent() }}</p>
      <form class="flex w-full max-w-md justify-center px-4" #form (submit)="submit($event, form)">
        <div
          lgGlassSearch
          label="Search the site"
          placeholder="Search the site"
          name="q"
          [backdrop]="scene"
          class="w-full"
          [action]="open"
          [layers]="[{ value: 'pages', label: 'Pages', icon: pagesIcon, items: pages }]"
        ></div>
      </form>
    </div>
  `,
})
export class SearchFormDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly pages = PAGES
  readonly sent = signal('Nothing sent yet')
  readonly open = (item: GlassSearchItem): void => {
    this.sent.set(`Opened ${item.label}`)
  }

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  submit(event: Event, form: HTMLFormElement): void {
    event.preventDefault()
    const text = new FormData(form).get('q')
    this.sent.set(
      typeof text === 'string' && text !== '' ? `Searched the site for ${text}` : 'Sent nothing: the field is empty',
    )
  }
}
