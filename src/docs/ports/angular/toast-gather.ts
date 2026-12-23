import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core'
import { GlassButton, GlassTabs, GlassToaster, toast } from '@skylence-ai/liquidglass-angular'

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

type Shown = { id: number; gather: boolean }

const MODES = [
  { value: 'gather', label: 'gather' },
  { value: 'still', label: '[gather]="false"' },
]

// `gather` is on by default: as a toast arrives the page leans in towards it and ripples as it lets go.
// `[gather]="false"` leaves the page still. Under reduced motion, and where the browser has no WebGL2, the
// page stays still either way. An app has one toaster; the one here stands only for a few seconds after each
// press.
@Component({
  selector: 'app-toast-gather',
  imports: [GlassButton, GlassTabs, GlassToaster],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-4 p-6 max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      @for (now of shown(); track now.id) {
        <ng-container lgGlassToaster [gather]="now.gather" />
      }
      <div
        lgGlassTabs
        aria-label="Gather"
        size="sm"
        [options]="modes"
        [value]="gather() ? 'gather' : 'still'"
        (valueChange)="gather.set($event === 'gather')"
      ></div>
      <button lgGlassButton [backdrop]="scene" (click)="show()">Show a toast</button>
    </div>
  `,
})
export class ToastGatherDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly modes = MODES
  readonly gather = signal(true)
  /** None or one: `@for` makes a new toaster for a new `id`. */
  readonly shown = signal<Shown[]>([])
  private gone: ReturnType<typeof setTimeout> | undefined
  private readonly injector = inject(Injector)

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
      this.destroyRef.onDestroy(() => {
        clearTimeout(this.gone)
      })
    })
  }

  /** A new toaster for each press, so it is in the page before `toast` is called. */
  show(): void {
    clearTimeout(this.gone)
    this.shown.set([{ id: (this.shown()[0]?.id ?? 0) + 1, gather: this.gather() }])
    this.gone = setTimeout(() => {
      this.shown.set([])
    }, 3200)
    afterNextRender(
      () => {
        toast({ title: this.gather() ? 'The page leans in' : 'The page stays still', duration: 2500 })
      },
      { injector: this.injector },
    )
  }
}
