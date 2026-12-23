import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassButton, GlassCounter, GlassTabs } from '@skylence-ai/liquidglass-solid'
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

const FORMATS: Record<string, Intl.NumberFormatOptions> = {
  Currency: { style: 'currency', currency: 'EUR' },
  Compact: { notation: 'compact' },
  Distance: { style: 'unit', unit: 'kilometer' },
}

const LOCALE_OPTIONS = ['en-US', 'de-DE', 'fr-FR'].map((name) => ({ value: name, label: name }))
const FORMAT_OPTIONS = Object.keys(FORMATS).map((name) => ({ value: name, label: name }))

// The number is written with Intl.NumberFormat: `locales` is the language and `format` its options. The
// separators and the symbols are on the drums too. Pass `locales` to write the same text on the server and
// in the browser.
export function CounterFormatDemo(): JSX.Element {
  let scene!: HTMLCanvasElement
  onMount(() => {
    onCleanup(keepPainted(scene))
  })

  const [amount, setAmount] = createSignal(1_234_567.5)
  const [locale, setLocale] = createSignal('en-US')
  const [format, setFormat] = createSignal('Currency')

  return (
    <div class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-5 p-6 max-sm:min-h-[340px]">
      <canvas
        ref={scene}
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      />
      <GlassCounter
        value={amount()}
        locales={locale()}
        format={FORMATS[format()]}
        class="text-3xl font-semibold text-foreground"
      />
      <GlassTabs aria-label="Locale" size="sm" options={LOCALE_OPTIONS} value={locale()} onValueChange={setLocale} />
      <GlassTabs aria-label="Format" size="sm" options={FORMAT_OPTIONS} value={format()} onValueChange={setFormat} />
      <GlassButton backdrop={scene} onClick={() => setAmount(amount() + 500_000)}>
        Add 500,000
      </GlassButton>
    </div>
  )
}
