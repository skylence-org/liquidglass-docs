import '@skylence-ai/liquidglass-react/glass.css'
import { Mic01Icon, PlusIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, type ReactNode } from 'react'

const TICKS = 61
const GAP = 7

/** Tick `i` of the ruler: how tall it is, and how much of its colour shows (1 in the middle, 0 at the ends). */
const tick = (i: number): { height: number; alpha: number } => {
  const middle = (TICKS - 1) / 2
  return {
    height: i % 10 === 0 ? 112 : i % 5 === 0 ? 80 : 40,
    alpha: Math.min(1, (1 - Math.abs(i - middle) / middle) / 0.4),
  }
}

/**
 * The backdrop: the stage's own colour and a ruler of 61 one-pixel lines, centred, in the canvas's
 * text colour. Each line sits on a whole device pixel. Colours come from the page, so a theme
 * change repaints it.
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
  ctx.fillStyle = style.color
  const left = (width - (TICKS + (TICKS - 1) * GAP)) / 2
  for (let i = 0; i < TICKS; i++) {
    const { height: length, alpha } = tick(i)
    ctx.globalAlpha = alpha
    const x = Math.round((left + i * (1 + GAP)) * dpr) / dpr
    const y = Math.round(((height - length) / 2) * dpr) / dpr
    ctx.fillRect(x, y, 1, length)
  }
}

// Hold a button and drag away (`pull` is on by default). It follows the pointer a little way
// through a rubber band, stretches along the pull and thins across it, and swings back like gel
// when you let go. The two round buttons are small, so they follow from the point you pressed; the
// wide one waits until the pointer is past its edge. The ruler behind them is there to read the
// stretch against.
export function ButtonPullDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = scene.current
    const repaint = (): void => {
      if (canvas !== null) paint(canvas)
    }
    // A new size or a theme change repaint the ruler; the glass draws again.
    const resize = new ResizeObserver(repaint)
    const theme = new MutationObserver(repaint)
    if (canvas !== null) resize.observe(canvas)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [])

  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center gap-4 overflow-hidden">
        <canvas
          ref={scene}
          aria-hidden
          className="absolute inset-0 -z-10 size-full bg-stage text-black/15 dark:text-white/15"
        />
        <GlassButton backdrop={scene} size="lg" tint={0.2} aria-label="Add" className="w-12 px-0">
          <HugeiconsIcon icon={PlusIcon} />
        </GlassButton>
        <GlassButton backdrop={scene} size="lg" tint={0.2}>
          Hold and drag
        </GlassButton>
        <GlassButton
          size="lg"
          material="tinted"
          aria-label="Record"
          className="w-12 bg-neutral-900 px-0 text-white dark:bg-white dark:text-neutral-900"
        >
          <HugeiconsIcon icon={Mic01Icon} />
        </GlassButton>
      </div>
    </div>
  )
}
