import '@skylence-ai/liquidglass-solid/glass.css'
import {
  GlassDialog,
  type GlassDialogChange,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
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

// `alert` is for a question that must be answered: a press outside does not close it, and focus starts on its
// first close part, the least destructive answer. Three answers stack, the main one (Save) on top and Cancel
// at the bottom; the one that throws the changes away is destructive, in red words. The `value` of the close
// part that was pressed arrives as `returnValue`.
export function DialogAlertDemo(): JSX.Element {
  let scene!: HTMLCanvasElement
  onMount(() => {
    onCleanup(keepPainted(scene))
  })

  const [answer, setAnswer] = createSignal('Nothing asked yet')
  const hear = (open: boolean, details: GlassDialogChange): void => {
    if (!open) setAnswer(details.returnValue === '' ? `Closed by ${details.reason}` : `Answered ${details.returnValue}`)
  }

  return (
    <div class="relative isolate flex min-h-[28rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[400px]">
      <canvas
        ref={scene}
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <GlassDialog alert onOpenChange={hear}>
        <GlassDialogTrigger
          backdrop={scene}
          size="lg"
          iconPosition="start"
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          }
        >
          Close Draft
        </GlassDialogTrigger>
        <GlassDialogContent tint={0.9}>
          <GlassDialogTitle>Save the changes to “Spring launch”?</GlassDialogTitle>
          <GlassDialogDescription>If you don’t, they will be lost.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose value="cancel">Cancel</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="discard">
              Don’t Save
            </GlassDialogClose>
            <GlassDialogClose variant="solid" value="save">
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">
        {answer()}
      </p>
    </div>
  )
}
