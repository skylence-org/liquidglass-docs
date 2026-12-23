import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  viewChild,
} from '@angular/core'
import {
  GlassButton,
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-angular'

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

const ALIGNS = ['start', 'center', 'end'] as const

// `align` lines the popover up with the start, the middle or the end of its button along the side it lies on.
// `over` lays it over the button instead of beside it: `edge` from the button's edge, `center` round its
// middle.
@Component({
  selector: 'app-popover-align',
  imports: [
    GlassButton,
    GlassPopover,
    GlassPopoverContent,
    GlassPopoverDescription,
    GlassPopoverTitle,
    GlassPopoverTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-wrap gap-3 max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      @for (align of aligns; track align) {
        <ng-container lgGlassPopover>
          <button lgGlassButton lgGlassPopoverTrigger [backdrop]="scene">{{ align }}</button>
          <div lgGlassPopoverContent [align]="align" class="w-40">
            <h2 lgGlassPopoverTitle>Align: {{ align }}</h2>
            <p lgGlassPopoverDescription>Lined up with the {{ align }} of the button.</p>
          </div>
        </ng-container>
      }
      <ng-container lgGlassPopover>
        <button lgGlassButton lgGlassPopoverTrigger [backdrop]="scene">over</button>
        <div lgGlassPopoverContent over="edge" class="w-40">
          <h2 lgGlassPopoverTitle>Over the button</h2>
          <p lgGlassPopoverDescription>It starts at the button's edge.</p>
        </div>
      </ng-container>
    </div>
  `,
})
export class PopoverAlignDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly aligns = ALIGNS

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
