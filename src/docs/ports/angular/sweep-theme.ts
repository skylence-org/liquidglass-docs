import {
  afterNextRender,
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core'
import { GlassButton } from '@skylence-ai/liquidglass-angular'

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

type Theme = 'light' | 'dark'

const THEMES = {
  light: { fill: '#f4f4f5', ink: '#18181b', button: 'bg-neutral-900 text-white' },
  dark: { fill: '#18181b', ink: '#f4f4f5', button: 'bg-neutral-100 text-neutral-900' },
}

// `turnTheme(to, control, set)` leans the page in towards the control and a band comes down the screen with
// the new theme behind it. `set` runs once, inside the view transition, so the update is rendered at once
// with `ApplicationRef.tick()`; where nothing can play it runs at once instead, so it is never called twice.
@Component({
  selector: 'app-sweep-theme',
  imports: [GlassButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage p-6 max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div
        class="flex h-32 w-64 flex-col items-center justify-center gap-4 rounded-lg"
        [style.background]="themes[theme()].fill"
        [style.color]="themes[theme()].ink"
      >
        <p class="text-body-sm font-medium">{{ theme() === 'dark' ? 'Dark theme' : 'Light theme' }}</p>
        @for (fresh of [{ key: theme() }]; track fresh.key) {
          <button lgGlassButton material="tinted" [class]="themes[theme()].button" (click)="toggle($event)">
            Switch theme
          </button>
        }
      </div>
    </div>
  `,
})
export class SweepThemeDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  private readonly app = inject(ApplicationRef)
  readonly themes = THEMES
  readonly theme = signal<Theme>('light')
  readonly show = (next: Theme): void => {
    this.theme.set(next)
    this.app.tick()
  }

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  async toggle(event: Event): Promise<void> {
    const control = event.currentTarget as HTMLElement
    const to = this.theme() === 'dark' ? 'light' : 'dark'
    try {
      const { turnTheme } = await import('@skylence-ai/liquidglass/page-effects')
      turnTheme(to, control, this.show)
    } catch {
      this.show(to)
    }
  }
}
