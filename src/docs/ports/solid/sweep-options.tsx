import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassButton, GlassTabs } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX, onCleanup, onMount } from 'solid-js'

const COLS = 13
const ROWS = 9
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

const FROMS = ['top', 'bottom', 'left', 'right', 'center'] as const
// Four colours of your own: deep, vivid, light, pale. `null` is the library's palette.
const COLOURS: Record<string, string[] | null> = {
  Palette: null,
  Blue: ['#0a3d91', '#3291ff', '#9ed0ff', '#e6f3ff'],
  Orange: ['#7a2e00', '#ff9f0a', '#ffd08a', '#fff2dc'],
}
const PAGES = [
  { name: 'Blue page', fill: '#3291FF', ink: '#ffffff' },
  { name: 'Green page', fill: '#30d158', ink: '#000000' },
]

const options = (names: readonly string[]): { value: string; label: string }[] =>
  names.map((name) => ({ value: name, label: name }))
const SIDES = options(FROMS)
const LOOKS = options(['wave', 'band'])
const NAMES = options(Object.keys(COLOURS))

// `from` is the side the wave comes from (or a `center` ring), `look` is `wave` or `band` (the band is also
// what plays where there is no WebGL2) and `colors` replaces the palette. Under reduced motion none of them
// shows: the page changes inside the browser's own cross-fade, opacity only.
export function SweepOptionsDemo(): JSX.Element {
  let scene!: HTMLCanvasElement
  onMount(() => {
    onCleanup(keepPainted(scene))
  })

  const [index, setIndex] = createSignal(0)
  const [from, setFrom] = createSignal('left')
  const [look, setLook] = createSignal('wave')
  const [colour, setColour] = createSignal('Blue')
  const page = () => PAGES[index()] ?? PAGES[0]!
  const show = (next: number): void => {
    setIndex(next)
  }
  const turn = async (control: HTMLElement): Promise<void> => {
    const next = 1 - index()
    try {
      const { sweepFrom, sweepPage } = await import('@skylence-ai/liquidglass/page-effects')
      const played = sweepPage({
        ...sweepFrom(control, FROMS.find((side) => side === from()) ?? 'left'),
        tune: { look: look() === 'band' ? 'band' : 'wave' },
        colors: COLOURS[colour()] ?? null,
        work: Promise.resolve(),
        change: () => show(next),
      })
      if (!played) show(next)
    } catch {
      show(next)
    }
  }

  return (
    <div class="relative isolate flex min-h-[27rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-4 p-6 max-sm:min-h-[384px]">
      <canvas
        ref={scene}
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <GlassTabs aria-label="From" size="sm" options={SIDES} value={from()} onValueChange={setFrom} />
      <GlassTabs aria-label="Look" size="sm" options={LOOKS} value={look()} onValueChange={setLook} />
      <GlassTabs aria-label="Colours" size="sm" options={NAMES} value={colour()} onValueChange={setColour} />
      <div
        class="flex h-16 w-56 items-center justify-center rounded-lg text-body-sm font-medium"
        style={{ background: page().fill, color: page().ink }}
      >
        {page().name}
      </div>
      <GlassButton backdrop={scene} size="lg" onClick={(event) => turn(event.currentTarget)}>
        Turn the page
      </GlassButton>
    </div>
  )
}
