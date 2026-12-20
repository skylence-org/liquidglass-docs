import { useCallback, useEffect, useState, type ReactNode } from 'react'

import { cn } from '../lib/utils.ts'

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

/**
 * The stage every glass demo stands on: the stage colour and a fine grid, painted on one canvas that
 * the glass inside reads as its `backdrop`. Children get the canvas element to pass on (undefined on the
 * first render, until it is in the page). The grid repaints when the stage is resized or the theme
 * changes, and the glass draws again.
 */
export function DemoScene({
  children,
  className,
}: {
  children: (backdrop: HTMLCanvasElement | undefined) => ReactNode
  className?: string
}): ReactNode {
  const [canvas, setCanvas] = useState<HTMLCanvasElement>()
  // Painted as the canvas joins the page, before any glass inside draws from it.
  const attach = useCallback((node: HTMLCanvasElement | null): void => {
    if (node !== null) paint(node)
    setCanvas(node ?? undefined)
  }, [])

  useEffect(() => {
    if (canvas === undefined) return () => {}
    const again = (): void => {
      paint(canvas)
    }
    const resize = new ResizeObserver(again)
    resize.observe(canvas)
    const theme = new MutationObserver(again)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [canvas])

  return (
    <div
      className={cn(
        'relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage',
        className,
      )}
    >
      <canvas
        ref={attach}
        aria-hidden
        className="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      {children(canvas)}
    </div>
  )
}
