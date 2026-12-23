import '@skylence-ai/liquidglass-solid/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
} from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX, onCleanup, onMount } from 'solid-js'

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

// A `GlassMenuSub` holds a row and the card it opens beside it. The pointer resting on the row, a click on
// it, or ArrowRight opens the card on its first item; ArrowLeft or Escape closes just the card.
export function DropdownSubmenuDemo(): JSX.Element {
  let scene!: HTMLCanvasElement
  onMount(() => {
    onCleanup(keepPainted(scene))
  })

  const [chosen, setChosen] = createSignal('nothing yet')
  const pick = (name: string): void => {
    setChosen(name)
  }

  return (
    <div class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]">
      <canvas
        ref={scene}
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger backdrop={scene}>File</GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent aria-label="File">
          <GlassDropdownMenuItem onSelect={() => pick('New')}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 5h6l3 3h9v12H3ZM12 17v-6M9 14l3-3 3 3" />
            </svg>
            New
          </GlassDropdownMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 15V2M7 7l5-5 5 5M4 12v9h16v-9" />
              </svg>
              Share
            </GlassMenuSubTrigger>
            <GlassMenuSubContent aria-label="Share">
              <GlassDropdownMenuItem onSelect={() => pick('Share by email')}>Email</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => pick('Share by link')}>Link</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => pick('Share by message')}>Message</GlassDropdownMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem onSelect={() => pick('Print')}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 8V2h10v6M7 17H2V8h20v9h-5M7 14h10v8H7Z" />
            </svg>
            Print
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">
        Chose: {chosen()}
      </p>
    </div>
  )
}
