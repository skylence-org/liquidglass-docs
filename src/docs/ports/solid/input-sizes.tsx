import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassInput } from '@skylence-ai/liquidglass-solid'
import { createSignal, For, type JSX, onCleanup, onMount } from 'solid-js'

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

const SIZES = ['sm', 'md', 'lg'] as const

// `size` is `sm`, `md` (the default) or `lg`: 32, 40 or 48 px tall. The field is 18rem wide unless a class
// says otherwise; `w-full` here lets it shrink on a narrow screen.
export function InputSizesDemo(): JSX.Element {
  let scene!: HTMLCanvasElement
  onMount(() => {
    onCleanup(keepPainted(scene))
  })

  const [typed, setTyped] = createSignal('Nothing typed yet')

  return (
    <div class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]">
      <canvas
        ref={scene}
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <div class="flex w-full max-w-xs flex-col gap-4 px-4">
        <For each={SIZES}>
          {(size) => (
            <div class="flex flex-col gap-1.5">
              <label for={`name-${size}`} class="text-body-sm font-medium text-foreground">
                Name ({size})
              </label>
              <GlassInput
                id={`name-${size}`}
                size={size}
                placeholder="Ada Lovelace"
                backdrop={scene}
                class="w-full"
                onValueChange={(value) => setTyped(`name-${size}: ${value === '' ? 'empty' : value}`)}
              />
            </div>
          )}
        </For>
      </div>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">
        {typed()}
      </p>
    </div>
  )
}
