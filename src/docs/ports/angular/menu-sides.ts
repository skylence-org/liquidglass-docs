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
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLS = 13
const ROWS = 11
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

const SIDES = [
  { side: 'top', label: 'Open above', place: 'col-start-2 row-start-1', d: 'M12 19V5M6 11l6-6 6 6' },
  { side: 'left', label: 'Open to the left', place: 'col-start-1 row-start-2', d: 'M19 12H5M11 6l-6 6 6 6' },
  { side: 'right', label: 'Open to the right', place: 'col-start-3 row-start-2', d: 'M5 12h14M13 6l6 6-6 6' },
  { side: 'bottom', label: 'Open below', place: 'col-start-2 row-start-3', d: 'M12 5v14M6 13l6 6 6-6' },
] as const

// Four buttons, four sides. `side` says where the menu lies and the glass finds its own way there: the edge
// that faces the menu runs ahead, the rest of the outline follows.
@Component({
  selector: 'app-menu-sides',
  imports: [GlassButton, GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[40rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[592px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div class="grid grid-cols-3 grid-rows-3 gap-2">
        @for (item of sides; track item.side) {
          <div [class]="item.place">
            <ng-container lgGlassMenu>
              <button
                lgGlassButton
                lgGlassMenuTrigger
                [backdrop]="scene"
                size="lg"
                [aria-label]="item.label"
                class="w-12 px-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path [attr.d]="item.d" />
                </svg>
              </button>
              <div lgGlassMenuContent [aria-label]="item.label" [side]="item.side" align="center">
                <button lgGlassMenuItem>Rename</button>
                <button lgGlassMenuItem>Duplicate</button>
                <button lgGlassMenuItem>Archive</button>
              </div>
            </ng-container>
          </div>
        }
      </div>
    </div>
  `,
})
export class MenuSidesDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly sides = SIDES

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
