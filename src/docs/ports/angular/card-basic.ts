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
import { GlassCard } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLORS = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']
const STEP = 108
const PERIOD = COLORS.length * STEP

/** One row of pills, `slide` px along and wrapped, so the row never ends. */
function paintRow(ctx: CanvasRenderingContext2D, width: number, top: number, shift: number, slide: number): void {
  const along = ((slide % PERIOD) + PERIOD) % PERIOD
  for (let i = -COLORS.length; i * STEP < width; i++) {
    ctx.fillStyle = COLORS[(((i + shift) % COLORS.length) + COLORS.length) % COLORS.length] ?? '#0a84ff'
    ctx.beginPath()
    ctx.roundRect(i * STEP + along, top, 96, 48, 24)
    ctx.fill()
  }
}

/** The backdrop: the stage's own colour and two rows of pills sliding past each other, `seconds` in. */
function paint(canvas: HTMLCanvasElement, seconds: number): void {
  const dpr = window.devicePixelRatio
  const { width, height } = canvas.getBoundingClientRect()
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
  }
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = getComputedStyle(canvas).backgroundColor
  ctx.fillRect(0, 0, width, height)
  paintRow(ctx, width, height / 2 - 60, 0, -seconds * 30)
  paintRow(ctx, width, height / 2 + 12, 3, seconds * 22)
}

/** Paints now and, unless motion is reduced, on every frame. Returns what stops it. */
function run(canvas: HTMLCanvasElement, setWide: (wide: boolean) => void): () => void {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let frame = 0
  const draw = (now: number): void => {
    paint(canvas, now / 1000)
    if (!still) frame = requestAnimationFrame(draw)
  }
  draw(performance.now())
  // A new size or a theme change repaints a still canvas; the glass draws again.
  const again = (): void => {
    paint(canvas, performance.now() / 1000)
  }
  const resize = new ResizeObserver(([entry]) => {
    again()
    // The second card needs 452 px of stage. Below that it is not rendered, so it holds no glass.
    setWide((entry?.contentRect.width ?? 0) >= 452)
  })
  resize.observe(canvas)
  const theme = new MutationObserver(again)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    theme.disconnect()
  }
}

// Two rows of colour slide behind two cards, painted on one canvas, and the rims bend them as
// they pass. The rows move, so the cards are `live`: they read the canvas again on every frame.
// Under reduced motion the rows stand still.
@Component({
  selector: 'app-card-basic-demo',
  imports: [GlassCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative isolate flex h-72 w-full items-center justify-center gap-5 overflow-hidden rounded-xl bg-stage">
      <canvas #scene aria-hidden="true" class="absolute inset-0 -z-10 size-full bg-stage"></canvas>
      <div lgGlassCard [live]="true" [backdrop]="scene" class="flex size-44 flex-col justify-between p-4">
        <div>
          <p class="text-[13px] font-semibold">Istanbul</p>
          <p class="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">16°</p>
        </div>
        <div class="text-[12px] leading-snug font-semibold">
          <p>Cloudy</p>
          <p class="opacity-60">H:19° L:15°</p>
        </div>
      </div>
      @if (wide()) {
        <div lgGlassCard [live]="true" [backdrop]="scene" class="flex h-44 w-64 flex-col justify-between p-5">
          <div class="flex items-baseline justify-between">
            <p class="text-[14px] font-semibold">Wednesday</p>
            <p class="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">17</p>
          </div>
          <ul class="flex flex-col gap-2">
            @for (e of events; track e.title) {
              <li class="flex items-stretch gap-2.5">
                <span class="w-1 shrink-0 rounded-full" [style.background]="e.colour"></span>
                <span>
                  <span class="block text-[13px] leading-tight font-semibold">{{ e.title }}</span>
                  <span class="block text-[11px] font-medium opacity-60">{{ e.note }}</span>
                </span>
              </li>
            }
          </ul>
        </div>
      }
    </div>
  `,
})
export class CardBasicDemo {
  protected readonly events = [
    { title: 'Design review', note: '10:00 · Studio', colour: '#0a84ff' },
    { title: 'Team standup', note: '14:30 · Room 4', colour: '#ff6b3d' },
  ]
  protected readonly wide = signal(false)
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const canvas = this.sceneRef().nativeElement
      const stop = run(canvas, (w) => {
        this.wide.set(w)
      })
      this.destroyRef.onDestroy(() => {
        stop()
      })
    })
  }
}
