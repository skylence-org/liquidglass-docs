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
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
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

// `lgGlassDropdownMenuTrigger` without `lgGlassButton` puts the trigger's behaviour (the open and shut,
// `aria-haspopup`, `aria-expanded`, the arrow keys) on your own element: here the three dots of a button
// group, which stand apart in a body of their own and unfold into the menu. The menu's content sits beside
// the toolbar, not inside it: a button group styles every button in it. Where the row would not fit (a
// phone), the labels step aside and the icons carry it.
@Component({
  selector: 'app-dropdown-aschild',
  imports: [
    GlassButtonGroup,
    GlassButtonGroupItem,
    GlassDropdownMenu,
    GlassDropdownMenuContent,
    GlassDropdownMenuItem,
    GlassDropdownMenuSeparator,
    GlassDropdownMenuTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage @container max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <ng-container lgGlassDropdownMenu over="center">
        <div lgGlassButtonGroup aria-label="Message" [backdrop]="scene">
          <div lgGlassButtonGroup class="bg-neutral-900 text-white">
            <button lgGlassButtonGroupItem aria-label="Back" class="px-0" (click)="pick('Back')">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
          </div>
          <div lgGlassButtonGroup>
            <button lgGlassButtonGroupItem class="@max-[440px]:px-0" (click)="pick('Archive')">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 8h17l-.8 11a2 2 0 0 1-2 2H6.3a2 2 0 0 1-2-2ZM2 3h20v5H2ZM10 12h4" />
              </svg>
              <span class="@max-[440px]:sr-only">Archive</span>
            </button>
            <button lgGlassButtonGroupItem class="@max-[440px]:px-0" (click)="pick('Report')">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M4 21V5c5-3.5 9 2 16-1v10c-7 3-11-2.5-16 1" />
              </svg>
              <span class="@max-[440px]:sr-only">Report</span>
            </button>
          </div>
          <div lgGlassButtonGroup [backdrop]="scene" material="clear">
            <button lgGlassButtonGroupItem class="@max-[440px]:px-0" (click)="pick('Snooze')">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span class="@max-[440px]:sr-only">Snooze</span>
            </button>
          </div>
          <div lgGlassButtonGroup>
            <button lgGlassButtonGroupItem lgGlassDropdownMenuTrigger aria-label="More" class="px-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M6 12h.01M12 12h.01M18 12h.01" />
              </svg>
            </button>
          </div>
        </div>
        <div lgGlassDropdownMenuContent aria-label="More" data-glass-tone="light" [tint]="0.9" class="text-neutral-900">
          <button lgGlassDropdownMenuItem (itemSelect)="pick('Mark as read')">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M2 10v8a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-8L12 3ZM2 10l10 6 10-6" />
            </svg>
            Mark as read
          </button>
          <button lgGlassDropdownMenuItem (itemSelect)="pick('Add label')">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3h9l9 9-9 9-9-9ZM8 8h.01" />
            </svg>
            Add label
          </button>
          <button lgGlassDropdownMenuItem (itemSelect)="pick('Mute thread')">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M15.5 18a3.5 3.5 0 0 1-7 0M9 3.2a7 7 0 0 1 10 6.3v4l1.5 2.5M17 18H4.5L6 14V8M2 2l20 20" />
            </svg>
            Mute thread
          </button>
          <div lgGlassDropdownMenuSeparator></div>
          <button lgGlassDropdownMenuItem destructive (itemSelect)="pick('Delete')">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18M8 6l1-3h6l1 3M5 6l1 15h12l1-15M10 11v6M14 11v6" />
            </svg>
            Delete
          </button>
        </div>
      </ng-container>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ done() }}</p>
    </div>
  `,
})
export class DropdownAsChildDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly done = signal('Nothing done yet')

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  pick(word: string): void {
    this.done.set(`${word} pressed`)
  }
}
