import { useCallback, useEffect, useState, type ReactNode } from 'react'

import { cn } from '../lib/utils.ts'

const COLS = 13
const ROWS = 7
const CELL = 40

/** The stage's height, as the original draws it: the `min-h-*` of the class (24rem when there is none). */
const MIN_HEIGHT = /(?:^|\s)min-h-(?:\[(?<n>[\d.]+)(?<unit>rem|px)\]|96)(?=\s|$)/u

/**
 * Below sm the original's stage has 24 px of padding instead of 48, so it is 48 px shorter, but never under 340.
 * The stage reads the result from `--stage-min`.
 */
function stageMin(className: string | undefined): Record<string, string> {
  const found = MIN_HEIGHT.exec(className ?? '')?.groups
  const height = found?.['n'] === undefined ? 384 : Number(found['n']) * (found['unit'] === 'rem' ? 16 : 1)
  return { '--stage-min': `${Math.max(340, height - 48)}px` }
}

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number, cols: number, rows: number): number => {
  const distance = Math.hypot((col - (cols - 1) / 2) / (cols / 2), (row - (rows - 1) / 2) / (rows / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/**
 * The backdrop: the stage's own colour and a fine grid centred on the glass, each cell drawing its
 * top and left line, fainter the further it is from the glass. Colours come from the stage, so
 * the grid follows the theme.
 */
function paint(canvas: HTMLCanvasElement, grid: boolean, dx: number, dy: number, cols: number, rows: number): void {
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
  if (!grid) return
  const left = Math.round((width - cols * CELL) / 2 + dx)
  const top = Math.round((height - rows * CELL) / 2 + dy)
  for (let i = 0; i < cols * rows; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    ctx.globalAlpha = fade(col, row, cols, rows)
    ctx.fillStyle = style.color
    ctx.fillRect(left + col * CELL, top + row * CELL, CELL, 1)
    ctx.fillRect(left + col * CELL, top + row * CELL, 1, CELL)
  }
}

/** Calls `again` when the canvas is resized or the theme class on <html> changes; returns the way to stop. */
function watch(canvas: HTMLCanvasElement, again: () => void): () => void {
  const resize = new ResizeObserver(again)
  resize.observe(canvas)
  const theme = new MutationObserver(again)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => {
    resize.disconnect()
    theme.disconnect()
  }
}

/**
 * The stage every glass demo stands on: the stage colour and a fine grid, painted on one canvas that
 * the glass inside reads as its `backdrop`. Children render once the canvas is in the page and get it to
 * pass on, so no glass is built before its backdrop exists (the stage keeps its height meanwhile).
 * `grid={false}` leaves the plain stage colour; `gridOffset` moves the grid's centre off the stage's
 * (x, y in px) for glass that sits off-centre; `rows` and `cols` are how many cell rows (7) and columns (13) the grid
 * has, more where the original draws a bigger one. The canvas repaints when the stage is resized or the
 * theme changes, and the glass draws again.
 */
export function DemoScene({
  children,
  className,
  grid = true,
  gridOffset = [0, 0],
  rows = ROWS,
  cols = COLS,
}: {
  children: (backdrop: HTMLCanvasElement) => ReactNode
  className?: string
  grid?: boolean
  gridOffset?: readonly [x: number, y: number]
  rows?: number
  cols?: number
}): ReactNode {
  const [dx, dy] = gridOffset
  const [canvas, setCanvas] = useState<HTMLCanvasElement>()
  // Painted as the canvas joins the page, before any glass inside draws from it.
  const attach = useCallback(
    (node: HTMLCanvasElement | null): void => {
      if (node !== null) paint(node, grid, dx, dy, cols, rows)
      setCanvas(node ?? undefined)
    },
    [grid, dx, dy, cols, rows],
  )

  useEffect(() => {
    if (canvas === undefined) return () => {}
    return watch(canvas, () => {
      paint(canvas, grid, dx, dy, cols, rows)
    })
  }, [canvas, grid, dx, dy, cols, rows])

  return (
    <div
      style={stageMin(className)}
      className={cn(
        'relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-(--stage-min)',
        className,
      )}
    >
      <canvas
        ref={attach}
        aria-hidden
        className="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      {canvas === undefined ? null : children(canvas)}
    </div>
  )
}
