<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-vue'
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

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

const scene = useTemplateRef<HTMLCanvasElement>('scene')
let stop: (() => void) | undefined

onMounted(() => {
  if (scene.value !== null) stop = keepPainted(scene.value)
})

onBeforeUnmount(() => {
  stop?.()
})

const CITIES = [
  'Amsterdam',
  'Antwerp',
  'Athens',
  'Berlin',
  'Bern',
  'Brussels',
  'Budapest',
  'Lisbon',
  'London',
  'Madrid',
]

// A layer can answer later: `search` gets the text and an `AbortSignal` that fires when the text changes.
// What it resolves is listed under the text, and a search that rejects is dropped.
function findCities(query: string, signal: AbortSignal): Promise<{ value: string; label: string }[]> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const wanted = query.trim().toLowerCase()
      resolve(
        CITIES.filter((city) => city.toLowerCase().includes(wanted)).map((city) => ({ value: city, label: city })),
      )
    }, 700)
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}

const LAYERS: GlassSearchLayer[] = [{ value: 'cities', label: 'Cities', search: findCities }]

// `@action` gets the item that was picked. The `icon` slot draws the icon of a layer and of its results.
const picked = ref('Pick a city')
const go = (item: { label: string }): void => {
  picked.value = `Going to ${item.label}`
}
</script>

<template>
  <div
    class="relative isolate flex min-h-[30rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[432px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <p role="status" class="absolute top-5 h-5 text-ui text-muted-foreground">{{ picked }}</p>
    <GlassSearch
      label="Find a city"
      placeholder="Find a city"
      :limit="3"
      :backdrop="scene"
      class="w-[calc(100%-2rem)] max-w-md"
      @action="go"
      :layers="LAYERS"
    >
      <template #icon>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 11a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 5 5" />
        </svg>
      </template>
    </GlassSearch>
  </div>
</template>
