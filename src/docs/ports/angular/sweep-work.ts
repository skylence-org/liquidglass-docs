import {
  afterNextRender,
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  computed,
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

const PAGES = [
  { name: 'Yesterday', fill: '#3291FF', ink: '#ffffff' },
  { name: 'Today', fill: '#30d158', ink: '#000000' },
]

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

const until = (ready: () => boolean): Promise<void> =>
  new Promise((resolve) => {
    const check = (): void => {
      if (ready()) resolve()
      else setTimeout(check, 100)
    }
    check()
  })

// `work` is what the page waits on. The page leans in while it is pending and the wave leaves once it
// settles, so `change` swaps a page that is already there (the update is rendered at once with
// `ApplicationRef.tick()`). A `work` that rejects leaves the page as it is, and one that never settles holds
// the sweep on the screen: give it a limit where that can happen. `sweepPage` returns at once, so the button
// stays disabled until `canSweep()` is true again: a press while a sweep is still on the screen would get
// `false` and turn the page with no wave.
@Component({
  selector: 'app-sweep-work',
  imports: [GlassButton],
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
      <div
        class="flex h-20 w-56 items-center justify-center rounded-lg text-body-sm font-medium"
        [style.background]="page().fill"
        [style.color]="page().ink"
      >
        {{ page().name }}
      </div>
      <button lgGlassButton [backdrop]="scene" [disabled]="busy()" (click)="load($event)">Load the next page</button>
      <p role="status" class="h-5 text-ui text-muted-foreground">{{ status() }}</p>
    </div>
  `,
})
export class SweepWorkDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  private readonly app = inject(ApplicationRef)
  readonly index = signal(0)
  readonly status = signal('Ready')
  readonly busy = signal(false)
  readonly page = computed(() => PAGES[this.index()] ?? PAGES[0]!)
  readonly show = (next: number): void => {
    this.index.set(next)
    this.status.set('Turned')
    this.app.tick()
  }

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  async load(event: Event): Promise<void> {
    const control = event.currentTarget as HTMLElement
    const next = 1 - this.index()
    this.busy.set(true)
    this.status.set('Loading')
    const work = wait(1500)
    try {
      const { canSweep, sweepFrom, sweepPage } = await import('@skylence-ai/liquidglass/page-effects')
      const played = sweepPage({ ...sweepFrom(control, 'bottom'), work, change: () => this.show(next) })
      await work
      if (played) await until(canSweep)
      else this.show(next)
    } catch {
      this.show(next)
    }
    this.busy.set(false)
  }
}
