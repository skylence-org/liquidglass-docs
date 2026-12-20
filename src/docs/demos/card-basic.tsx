import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCard } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

const EVENTS = [
  { title: 'Design review', note: '10:00 · Studio', colour: '#0a84ff' },
  { title: 'Team standup', note: '14:30 · Room 4', colour: '#ff6b3d' },
]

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
export function CardBasicDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const canvas = scene.current
    const stop = canvas === null ? undefined : run(canvas, setWide)
    return () => {
      stop?.()
    }
  }, [])

  return (
    <div className="relative isolate flex h-72 w-full items-center justify-center gap-5 overrelative isolate flex min-h-96 w-fulllate flex h-72 w-full items-center justify-center gap-5 relative isolate flex min-h-96 w-full max-sm:min-h-[340px] flex h-72 w-full items-center justify-center gap-5 overrelative isolate flex min-h-96 w-fulllate flex h-72 w-full items-center justify-center gap-5 overflow-hidden rounded-xl bg-stage">
      <canvas ref={scene} aria-hidden className="absolute inset-0 -z-10 size-full bg-stage"></canvas>
      <GlassCard live backdrop={scene} className="flex size-44 flex-col justify-between p-4">
        <div>
          <p className="text-[13px] font-semibold">Istanbul</p>
          <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">16°</p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <p>Cloudy</p>
          <p className="opacity-60">H:19° L:15°</p>
        </div>
      </GlassCard>
      {wide && (
        <GlassCard live backdrop={scene} className="flex h-44 w-64 flex-col justify-between p-5">
          <div className="flex items-baseline justify-between">
            <p className="text-[14px] font-semibold">Wednesday</p>
            <p className="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">17</p>
          </div>
          <ul className="flex flex-col gap-2">
            {EVENTS.map((e) => (
              <li key={e.title} className="flex items-stretch gap-2.5">
                <span className="w-1 shrink-0 rounded-full" style={{ background: e.colour }}></span>
                <span>
                  <span className="block text-[13px] leading-tight font-semibold">{e.title}</span>
                  <span className="block text-[11px] font-medium opacity-60">{e.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </div>
  )
}
