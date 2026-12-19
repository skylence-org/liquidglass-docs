import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  viewChild,
} from '@angular/core'
import { GlassCard } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const BANDS: [color: string, from: number, to: number][] = [
  ['#0a84ff', 0, 0.24],
  ['#5e5ce6', 0.24, 0.46],
  ['#bf5af2', 0.46, 0.66],
  ['#ff375f', 0.66, 0.84],
  ['#ff9f0a', 0.84, 1],
]

/** The backdrop: a wallpaper of five hard-edged bands along a 155 degree line, and three flat discs. */
function paint(canvas: HTMLCanvasElement): void {
  const dpr = window.devicePixelRatio
  const { width, height } = canvas.getBoundingClientRect()
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  ctx.scale(dpr, dpr)
  // CSS's 155deg line: the bands lie across it. Rotate onto it, then fill each band as a flat rectangle
  // that is as long as the box is along the line, so the bands cover every corner.
  const angle = (155 * Math.PI) / 180
  const half = (Math.abs(width * Math.sin(angle)) + Math.abs(height * Math.cos(angle))) / 2
  const reach = Math.hypot(width, height)
  ctx.save()
  ctx.translate(width / 2, height / 2)
  ctx.rotate(Math.atan2(-Math.cos(angle), Math.sin(angle)))
  for (const [color, from, to] of BANDS) {
    ctx.fillStyle = color
    ctx.fillRect(-half + from * 2 * half, -reach, (to - from) * 2 * half, 2 * reach)
  }
  ctx.restore()
  const discs: [color: string, x: number, y: number, r: number][] = [
    ['#ffd60a', width * 0.08 + 80, 40, 80],
    ['#30d158', width * 0.94 - 112, height * 0.38 + 112, 112],
    ['#ffffff', width * 0.22 + 96, height - 32, 96],
  ]
  for (const [color, x, y, r] of discs) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fill()
  }
}

// A home screen of widgets over a still wallpaper: bands of colour and three hard-edged discs,
// painted on one canvas, and the rims bend them. Nothing moves behind the cards, so they need no
// `live`: the glass draws when something changes and rests otherwise.
@Component({
  selector: 'app-card-widgets-demo',
  imports: [GlassCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative isolate flex w-full justify-center overflow-hidden rounded-xl px-3 py-10 sm:px-5 sm:py-16">
      <canvas #scene aria-hidden="true" class="absolute inset-0 -z-10 size-full"></canvas>
      <div class="grid w-full max-w-[316px] grid-cols-2 gap-3 sm:max-w-[372px] sm:gap-5">
        <div lgGlassCard [backdrop]="scene" class="flex aspect-square flex-col justify-between p-3 sm:p-4">
          <span class="block w-12 sm:w-[72px]">
            <svg role="img" aria-label="70%" viewBox="0 0 36 36" fill="none" stroke-width="4" class="block aspect-square w-full -rotate-90">
              <circle cx="18" cy="18" r="16" stroke="rgba(255, 55, 95, 0.22)" />
              <circle cx="18" cy="18" r="16" stroke="#ff375f" pathLength="100" stroke-dasharray="70 30" />
            </svg>
          </span>
          <div>
            <p class="text-[20px] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[26px]">
              420<span class="opacity-50">/600</span>
            </p>
            <p class="mt-1 text-[10px] font-semibold tracking-wide whitespace-nowrap text-[#ff375f] uppercase sm:text-[11px]">Move · kcal</p>
          </div>
        </div>
        <div lgGlassCard [backdrop]="scene" class="flex aspect-square flex-col justify-between p-3 sm:p-4">
          @for (d of devices; track d.name) {
            <div>
              <p class="flex items-center gap-1 text-[11px] leading-none font-semibold sm:gap-1.5 sm:text-[12px]">
                <span class="flex-1">{{ d.name }}</span>
                <span class="tabular-nums opacity-60">{{ d.level }}%</span>
              </p>
              <span class="mt-1.5 block h-1 overflow-hidden rounded-full bg-current/15">
                <span class="block h-full rounded-full" [style.width.%]="d.level" [style.background]="d.level > 20 ? '#30d158' : '#ff375f'"></span>
              </span>
            </div>
          }
        </div>
        <div lgGlassCard [backdrop]="scene" class="col-span-2 flex items-center gap-3.5 p-3.5 sm:gap-5 sm:p-5">
          <span aria-hidden="true" class="relative size-[72px] shrink-0 rounded-2xl bg-[#5e5ce6] sm:size-[104px]">
            <span class="absolute top-[8%] left-[8%] size-[44%] rounded-full bg-[#ffd60a]"></span>
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-[11px] font-semibold tracking-wide uppercase opacity-60">Now playing</p>
            <p class="mt-1 truncate text-[17px] leading-tight font-semibold tracking-[-0.01em]">Slow Liquid</p>
            <p class="truncate text-[13px] font-medium opacity-60">Glasswork</p>
            <span class="mt-3 block h-1 overflow-hidden rounded-full bg-current/15">
              <span class="block h-full w-[38%] rounded-full bg-current"></span>
            </span>
            <p class="mt-1.5 flex justify-between text-[11px] font-medium tabular-nums opacity-60">
              <span>1:12</span>
              <span>-2:04</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CardWidgetsDemo {
  protected readonly devices = [
    { name: 'Phone', level: 82 },
    { name: 'Earbuds', level: 64 },
    { name: 'Watch', level: 18 },
  ]
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const canvas = this.sceneRef().nativeElement
      const repaint = (): void => {
        paint(canvas)
      }
      // A new size repaints the wallpaper; the glass draws again.
      const resize = new ResizeObserver(repaint)
      resize.observe(canvas)
      this.destroyRef.onDestroy(() => {
        resize.disconnect()
      })
    })
  }
}
