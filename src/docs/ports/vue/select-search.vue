<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-vue'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

const COLS = 13
const ROWS = 7
const CELL = 40

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number): number => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/**
 * The backdrop: the stage's own colour and a fine grid around the glass, each cell drawing its top and left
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
  const top = Math.round((height - ROWS * CELL) / 2 + 14)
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
  { value: 'amsterdam', label: 'Amsterdam', group: 'Netherlands' },
  { value: 'rotterdam', label: 'Rotterdam', group: 'Netherlands' },
  { value: 'utrecht', label: 'Utrecht', group: 'Netherlands' },
  { value: 'antwerp', label: 'Antwerp', group: 'Belgium' },
  { value: 'brussels', label: 'Brussels', group: 'Belgium' },
  { value: 'ghent', label: 'Ghent', group: 'Belgium' },
  { value: 'lyon', label: 'Lyon', group: 'France' },
  { value: 'orleans', label: 'Orléans', group: 'France' },
  { value: 'paris', label: 'Paris', group: 'France' },
  { value: 'berlin', label: 'Berlin', group: 'Germany' },
  { value: 'cologne', label: 'Cologne', group: 'Germany' },
  { value: 'munich', label: 'Munich', group: 'Germany' },
]

const status = (results: number): string =>
  results === 0 ? 'No city found' : results === 1 ? '1 city' : `${results} cities`

// `search` puts a field over the list. An option's `group` is the heading it stands under, and typing it finds the
// whole group. `empty` is what the list shows when nothing matches, `status` what a screen reader is told.
</script>

<template>
  <div
    class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <GlassSelect
      label="Departure"
      placeholder="Pick a city"
      search="Search cities"
      empty="No city found"
      :status="status"
      :options="CITIES"
      :backdrop="scene"
    />
  </div>
</template>
