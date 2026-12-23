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
import {
  GlassButton,
  GlassPopover,
  GlassPopoverClose,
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

const TIMES = [
  { label: 'In an hour', d: 'M5 13a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 9v4l2 2M5 3 2 6M19 3l3 3' },
  { label: 'Tonight at 8', d: 'M21 14A9 9 0 1 1 10 3a7 7 0 0 0 11 11Z' },
  {
    label: 'Tomorrow morning',
    d: 'M17 18a5 5 0 0 0-10 0M12 2v7M8 6l4-4 4 4M4 10l1.5 1.5M1 18h2M21 18h2M18.5 11.5 20 10M1 22h22',
  },
]

// Press it: the button lets go of its label and unfolds, right where it is, into the popover
// (`over="center"`). The button opens and shuts it; Escape, a press outside and a `lgGlassPopoverClose` shut
// it too. Pick a time and it folds back into the button, which now says what you picked.
@Component({
  selector: 'app-popover-basic',
  imports: [
    GlassButton,
    GlassPopover,
    GlassPopoverClose,
    GlassPopoverContent,
    GlassPopoverDescription,
    GlassPopoverTitle,
    GlassPopoverTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[36rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[528px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <ng-container lgGlassPopover>
        <button lgGlassButton lgGlassPopoverTrigger [backdrop]="scene" class="h-12 text-[15px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 13a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 9v4l2 2M5 3 2 6M19 3l3 3" />
          </svg>
          {{ picked() }}
        </button>
        <div lgGlassPopoverContent over="center">
          <h2 lgGlassPopoverTitle>Remind me</h2>
          <p lgGlassPopoverDescription>We will send one notification, then leave you alone.</p>
          <div class="flex flex-col gap-1.5">
            @for (time of times; track time.label) {
              <button lgGlassPopoverClose class="justify-start px-4" (click)="picked.set(time.label)">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path [attr.d]="time.d" />
                </svg>
                {{ time.label }}
              </button>
            }
          </div>
        </div>
      </ng-container>
    </div>
  `,
})
export class PopoverBasicDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly times = TIMES
  readonly picked = signal('Remind me')

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
