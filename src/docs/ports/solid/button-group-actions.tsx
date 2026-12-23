import '@skylence-ai/liquidglass-solid/glass.css'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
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

// The actions of a message: nested groups, the outer one only spaces them. A group takes its own colour
// (Back) or clear glass (Snooze), and `reveal` is the word of an icon, shown under the pointer or the focus.
// The three dots are a body of glass of their own, and a menu that opens against it: `as` makes the trigger
// an item of the group.
export function ButtonGroupActionsDemo(): JSX.Element {
  let scene!: HTMLCanvasElement
  onMount(() => {
    onCleanup(keepPainted(scene))
  })

  const [done, setDone] = createSignal('Nothing done yet')
  const pick = (word: string): void => {
    setDone(`${word} pressed`)
  }

  return (
    <div class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage @container max-sm:min-h-[340px]">
      <canvas
        ref={scene}
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <GlassButtonGroup aria-label="Message" backdrop={scene}>
        <GlassButtonGroup class="bg-neutral-900 text-white">
          <GlassButtonGroupItem reveal="Back" onClick={() => pick('Back')}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Archive" class="@min-[440px]:[--glass-open:1]" onClick={() => pick('Archive')}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3.5 8h17l-.8 11a2 2 0 0 1-2 2H6.3a2 2 0 0 1-2-2ZM2 3h20v5H2ZM10 12h4" />
            </svg>
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Report" class="@min-[440px]:[--glass-open:1]" onClick={() => pick('Report')}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 21V5c5-3.5 9 2 16-1v10c-7 3-11-2.5-16 1" />
            </svg>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup backdrop={scene} material="clear">
          <GlassButtonGroupItem reveal="Snooze" onClick={() => pick('Snooze')}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 7v5l3 2" />
            </svg>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger as={GlassButtonGroupItem} aria-label="More">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M6 12h.01M12 12h.01M18 12h.01" />
              </svg>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent aria-label="More">
            <GlassMenuItem onSelect={() => pick('Mark as read')}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M2 10v8a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-8L12 3ZM2 10l10 6 10-6" />
              </svg>
              Mark as read
            </GlassMenuItem>
            <GlassMenuItem onSelect={() => pick('Add label')}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M3 3h9l9 9-9 9-9-9ZM8 8h.01" />
              </svg>
              Add label
            </GlassMenuItem>
            <GlassMenuItem onSelect={() => pick('Mute thread')}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M15.5 18a3.5 3.5 0 0 1-7 0M9 3.2a7 7 0 0 1 10 6.3v4l1.5 2.5M17 18H4.5L6 14V8M2 2l20 20" />
              </svg>
              Mute thread
            </GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive onSelect={() => pick('Delete')}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M8 6l1-3h6l1 3M5 6l1 15h12l1-15M10 11v6M14 11v6" />
              </svg>
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </GlassButtonGroup>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">
        {done()}
      </p>
    </div>
  )
}
