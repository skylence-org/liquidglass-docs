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
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-angular'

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

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// A promise from `[confirm]` keeps the track pending until it settles. When it rejects the thumb springs
// back, `errorLabel` replaces the instruction until the next slide, and `(confirmError)` hears the error.
@Component({
  selector: 'app-slide-async',
  imports: [GlassButton, GlassSlideToConfirm],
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
      <div class="w-full max-w-sm">
        <div
          lgGlassSlideToConfirm
          label="Slide to pay $18"
          [shimmer]="false"
          pendingLabel="Paying"
          successLabel="Paid"
          errorLabel="Payment failed, slide to retry"
          [resetAfter]="2000"
          [confirm]="pay"
          (confirmError)="failed($event)"
        ></div>
      </div>
      <p role="status" class="h-5 text-ui text-muted-foreground">{{ status() }}</p>
      <button lgGlassButton [backdrop]="scene" (click)="fail.set(!fail())">
        {{ fail() ? 'The next payment fails' : 'The next payment succeeds' }}
      </button>
    </div>
  `,
})
export class SlideAsyncDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly fail = signal(true)
  readonly status = signal('Ready')
  readonly pay = async (): Promise<void> => {
    this.status.set('Waiting for the bank')
    await wait(1000)
    if (this.fail()) throw new Error('declined')
    this.status.set('Paid')
  }

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  failed(error: unknown): void {
    this.status.set(`Failed: ${error instanceof Error ? error.message : 'unknown'}`)
  }
}
