import '@skylence-ai/liquidglass-react/glass.css'
import { PlayIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Glass } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, type ReactNode } from 'react'

const COLS = 13
const ROWS = 7
const CELL = 40

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number): number => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/**
 * The backdrop: the stage's own colour and a fine grid centred on the glass, each cell drawing its
 * top and left line, fainter the further it is from the glass. Colours come from the stage, so
 * the grid follows the theme.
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

// Clear glass bends whatever sits behind it: here, only a fine grid centred on the glass, on the
// stage's own colour. Watch its lines bend at the rim.
export function ButtonDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = scene.current
    // A theme change repaints the grid; the glass notices the canvas and draws again.
    const theme = new MutationObserver(() => {
      if (canvas !== null) paint(canvas)
    })
    if (canvas !== null) {
      paint(canvas)
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    }
    return () => {
      theme.disconnect()
    }
  }, [])

  return (
    <div className="relative isolate flex h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage">
      <canvas
        ref={scene}
        aria-hidden
        className="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <Glass backdrop={scene} interactive tint={0} className="h-16 rounded-full text-lg font-semibold text-foreground">
        {/* The glass is a div: a real button inside it brings the pointer, focus and keyboard. */}
        <button type="button" className="flex h-full cursor-pointer items-center gap-2.5 rounded-full px-8">
          <HugeiconsIcon icon={PlayIcon} className="size-5" />
          Play
        </button>
      </Glass>
    </div>
  )
}
