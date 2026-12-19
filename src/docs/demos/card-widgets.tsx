import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCard } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'

const DEVICES = [
  { name: 'Phone', level: 82 },
  { name: 'Earbuds', level: 64 },
  { name: 'Watch', level: 18 },
]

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

type SceneProps = { scene: RefObject<HTMLCanvasElement | null> }

/** Activity: one ring, one number. */
function Activity({ scene }: SceneProps): ReactNode {
  return (
    <GlassCard backdrop={scene} className="flex aspect-square flex-col justify-between p-3 sm:p-4">
      <span className="block w-12 sm:w-[72px]">
        <svg
          role="img"
          aria-label="70%"
          viewBox="0 0 36 36"
          fill="none"
          strokeWidth={4}
          className="block aspect-square w-full -rotate-90"
        >
          <circle cx={18} cy={18} r={16} stroke="rgba(255, 55, 95, 0.22)" />
          <circle cx={18} cy={18} r={16} stroke="#ff375f" pathLength={100} strokeDasharray="70 30" />
        </svg>
      </span>
      <div>
        <p className="text-[20px] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[26px]">
          420<span className="opacity-50">/600</span>
        </p>
        <p className="mt-1 text-[10px] font-semibold tracking-wide whitespace-nowrap text-[#ff375f] uppercase sm:text-[11px]">
          Move · kcal
        </p>
      </div>
    </GlassCard>
  )
}

/** Batteries: a level for each device. */
function Batteries({ scene }: SceneProps): ReactNode {
  return (
    <GlassCard backdrop={scene} className="flex aspect-square flex-col justify-between p-3 sm:p-4">
      {DEVICES.map(({ name, level }) => (
        <div key={name}>
          <p className="flex items-center gap-1 text-[11px] leading-none font-semibold sm:gap-1.5 sm:text-[12px]">
            <span className="flex-1">{name}</span>
            <span className="tabular-nums opacity-60">{level}%</span>
          </p>
          <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-current/15">
            <span
              className="block h-full rounded-full"
              style={{ width: `${level}%`, background: level > 20 ? '#30d158' : '#ff375f' }}
            ></span>
          </span>
        </div>
      ))}
    </GlassCard>
  )
}

/** Now playing: the cover, the track, and how far in. */
function NowPlaying({ scene }: SceneProps): ReactNode {
  return (
    <GlassCard backdrop={scene} className="col-span-2 flex items-center gap-3.5 p-3.5 sm:gap-5 sm:p-5">
      <span aria-hidden className="relative size-[72px] shrink-0 rounded-2xl bg-[#5e5ce6] sm:size-[104px]">
        <span className="absolute top-[8%] left-[8%] size-[44%] rounded-full bg-[#ffd60a]"></span>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">Now playing</p>
        <p className="mt-1 truncate text-[17px] leading-tight font-semibold tracking-[-0.01em]">Slow Liquid</p>
        <p className="truncate text-[13px] font-medium opacity-60">Glasswork</p>
        <span className="mt-3 block h-1 overflow-hidden rounded-full bg-current/15">
          <span className="block h-full w-[38%] rounded-full bg-current"></span>
        </span>
        <p className="mt-1.5 flex justify-between text-[11px] font-medium tabular-nums opacity-60">
          <span>1:12</span>
          <span>-2:04</span>
        </p>
      </div>
    </GlassCard>
  )
}

// A home screen of widgets over a still wallpaper: bands of colour and three hard-edged discs,
// painted on one canvas, and the rims bend them. Nothing moves behind the cards, so they need no
// `live`: the glass draws when something changes and rests otherwise.
export function CardWidgetsDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = scene.current
    const repaint = (): void => {
      if (canvas !== null) paint(canvas)
    }
    // A new size repaints the wallpaper; the glass draws again.
    const resize = new ResizeObserver(repaint)
    if (canvas !== null) resize.observe(canvas)
    return () => {
      resize.disconnect()
    }
  }, [])

  return (
    <div className="relative isolate flex w-full justify-center overflow-hidden rounded-xl px-3 py-10 sm:px-5 sm:py-16">
      <canvas ref={scene} aria-hidden className="absolute inset-0 -z-10 size-full" />
      <div className="grid w-full max-w-[316px] grid-cols-2 gap-3 sm:max-w-[372px] sm:gap-5">
        <Activity scene={scene} />
        <Batteries scene={scene} />
        <NowPlaying scene={scene} />
      </div>
    </div>
  )
}
