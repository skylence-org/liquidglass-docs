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
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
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

// A view menu: options that stay on (checkbox items), one choice among a few (radio items), a label over each
// group (`lgGlassMenuGroup`, `lgGlassMenuLabel`), a line between runs and a shortcut at the end of an action.
// Checking an option keeps the menu open; the action closes it.
@Component({
  selector: 'app-menu-groups',
  imports: [
    GlassButton,
    GlassMenu,
    GlassMenuCheckboxItem,
    GlassMenuContent,
    GlassMenuGroup,
    GlassMenuItem,
    GlassMenuLabel,
    GlassMenuRadioGroup,
    GlassMenuRadioItem,
    GlassMenuSeparator,
    GlassMenuShortcut,
    GlassMenuTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[38rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[560px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <ng-container lgGlassMenu>
        <button lgGlassButton lgGlassMenuTrigger [backdrop]="scene" class="h-12 text-[15px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M3 7h10M19 7h2M3 17h2M11 17h10M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0"
            />
          </svg>
          View
        </button>
        <div lgGlassMenuContent aria-label="View" align="center" class="min-w-56">
          <div lgGlassMenuGroup>
            <div lgGlassMenuLabel>Show</div>
            <button lgGlassMenuCheckboxItem [(checked)]="sidebar">Sidebar</button>
            <button lgGlassMenuCheckboxItem [(checked)]="preview">Preview</button>
          </div>
          <div lgGlassMenuSeparator></div>
          <div lgGlassMenuGroup>
            <div lgGlassMenuLabel>Sort by</div>
            <div lgGlassMenuRadioGroup [(value)]="sort">
              <button lgGlassMenuRadioItem value="name">Name</button>
              <button lgGlassMenuRadioItem value="date">Date modified</button>
              <button lgGlassMenuRadioItem value="size">Size</button>
            </div>
          </div>
          <div lgGlassMenuSeparator></div>
          <button lgGlassMenuItem>
            Refresh
            <span lgGlassMenuShortcut>⌘R</span>
          </button>
        </div>
      </ng-container>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">
        Sidebar {{ sidebar() ? 'on' : 'off' }}, preview {{ preview() ? 'on' : 'off' }}, sorted by {{ sort() }}
      </p>
    </div>
  `,
})
export class MenuGroupsDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly sidebar = signal(true)
  readonly preview = signal(false)
  readonly sort = signal('name')

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
