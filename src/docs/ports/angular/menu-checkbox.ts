import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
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
  GlassMenuTrigger,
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

// A checkbox item flips when it is pressed and the menu stays open, so several can be set in one visit. Here
// the page owns `checked` (`[(checked)]`); `defaultChecked` leaves it to the item.
@Component({
  selector: 'app-menu-checkbox',
  imports: [GlassButton, GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuTrigger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <ng-container lgGlassMenu>
        <button lgGlassButton lgGlassMenuTrigger [backdrop]="scene">Format</button>
        <div lgGlassMenuContent aria-label="Format">
          <button lgGlassMenuCheckboxItem [(checked)]="bold">Bold</button>
          <button lgGlassMenuCheckboxItem [(checked)]="italic">Italic</button>
          <button lgGlassMenuCheckboxItem [(checked)]="underline">Underline</button>
        </div>
      </ng-container>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">Text is {{ style() }}</p>
    </div>
  `,
})
export class MenuCheckboxDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly bold = signal(true)
  readonly italic = signal(false)
  readonly underline = signal(false)
  readonly style = computed(
    () =>
      [this.bold() && 'bold', this.italic() && 'italic', this.underline() && 'underline'].filter(Boolean).join(', ') ||
      'plain',
  )

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
