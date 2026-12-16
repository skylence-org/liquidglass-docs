import '@skylence-ai/liquidglass-react/glass.css'
import { PlusIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, type ReactNode } from 'react'

const LINES = 33

/**
 * The backdrop: the stage's own colour and 33 fine ruled lines from the top edge to the bottom
 * one, in the canvas's text colour. Colours come from the page, so a theme change repaints it.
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
  for (let i = 0; i < LINES; i++) {
    ctx.fillRect(0, (i * (height - 1)) / (LINES - 1), width, 1)
  }
}

// The glass takes the button's own corners: give it a `rounded-*` class and the rim, the light
// and the shadow follow. The ruled lines show the bend along the straight sides and around each
// corner.
export function ButtonCornersDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = scene.current
    const repaint = (): void => {
      if (canvas !== null) paint(canvas)
    }
    // A new size or a theme change repaint the lines; the glass draws again.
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
      <div className="relative isolate flex h-72 w-full max-w-2xl flex-wrap items-center justify-center gap-4 overflow-hidden rounded-3xl">
        <canvas
          ref={scene}
          aria-hidden
          className="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
        />
        <GlassButton
          backdrop={scene}
          size="xl"
          tint={0.3}
          className="rounded-2xl"
          icon={<HugeiconsIcon icon={PlusIcon} />}
          iconPosition="start"
        >
          New project
        </GlassButton>
        <GlassButton backdrop={scene} size="xl" className="rounded-2xl">
          Open
        </GlassButton>
      </div>
    </div>
  )
}
