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
import { GlassButton, GlassSearch } from '@skylence-ai/liquidglass-angular'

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

const FILES = [
  { value: 'report', label: 'Report.pdf' },
  { value: 'roadmap', label: 'Roadmap.md' },
]

const PEOPLE = [
  { value: 'rosa', label: 'Rosa Parks' },
  { value: 'ravi', label: 'Ravi Shankar' },
]

// Each result list opens over what lies under the field, so the field is the last thing in the stage.
// `[(query)]` and `[(layer)]` keep the text and the layer in signals of yours (`null`: every layer). A
// layer's `icon` is a template, since it stands in several places at once.
@Component({
  selector: 'app-search-controlled',
  imports: [GlassButton, GlassSearch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #filesIcon>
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
    <ng-template #peopleIcon>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0" />
      </svg>
    </ng-template>

    <div
      class="relative isolate flex min-h-[30rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[432px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <p role="status" class="absolute top-5 h-5 text-ui text-muted-foreground">
        {{ query() === '' ? 'Empty' : '"' + query() + '"' }} in {{ layer() ?? 'every layer' }}
      </p>
      <div class="flex w-full max-w-md flex-col items-center gap-4 px-4">
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button lgGlassButton [backdrop]="scene" [tint]="0.2" [disabled]="query() === ''" (click)="query.set('')">
            Clear
          </button>
          <button
            lgGlassButton
            [backdrop]="scene"
            [tint]="0.2"
            (click)="layer.set(layer() === 'people' ? null : 'people')"
          >
            {{ layer() === 'people' ? 'All layers' : 'People only' }}
          </button>
        </div>
        <div
          lgGlassSearch
          label="Search"
          placeholder="Search"
          [backdrop]="scene"
          class="w-full"
          [(query)]="query"
          [(layer)]="layer"
          [layers]="[
            { value: 'files', label: 'Files', icon: filesIcon, items: files },
            { value: 'people', label: 'People', icon: peopleIcon, items: people },
          ]"
        ></div>
      </div>
    </div>
  `,
})
export class SearchControlledDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly files = FILES
  readonly people = PEOPLE
  readonly query = signal('')
  readonly layer = signal<string | null>(null)

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
