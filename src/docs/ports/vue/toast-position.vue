<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton, GlassTabs, GlassToaster, toast } from '@skylence-ai/liquidglass-vue'
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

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

type Side = 'top' | 'bottom'
type Align = 'start' | 'center' | 'end'
type Shown = { id: number; side: Side; align: Align }

const SIDES = ['top', 'bottom'].map((side) => ({ value: side, label: side }))
const ALIGNS = ['start', 'center', 'end'].map((align) => ({ value: align, label: align }))

// `side` is the edge the stack stands on and `align` where along it: start, center or end. An app has one
// toaster; the one here stands only for a few seconds after each press.
const side = ref<Side>('bottom')
const align = ref<Align>('center')
const shown = ref<Shown | null>(null)
let gone: ReturnType<typeof setTimeout> | undefined

// A new toaster for each press, so it is in the page before `toast` is called.
const show = async (): Promise<void> => {
  clearTimeout(gone)
  shown.value = { id: (shown.value?.id ?? 0) + 1, side: side.value, align: align.value }
  gone = setTimeout(() => {
    shown.value = null
  }, 3200)
  await nextTick()
  toast({ title: `${side.value} ${align.value}`, duration: 2500 })
}

onBeforeUnmount(() => {
  clearTimeout(gone)
})
</script>

<template>
  <div
    class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-4 p-6 max-sm:min-h-[340px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <GlassToaster v-if="shown !== null" :key="shown.id" :side="shown.side" :align="shown.align" />
    <GlassTabs
      aria-label="Side"
      size="sm"
      :options="SIDES"
      :value="side"
      @value-change="(value) => (side = value === 'top' ? 'top' : 'bottom')"
    />
    <GlassTabs
      aria-label="Align"
      size="sm"
      :options="ALIGNS"
      :value="align"
      @value-change="(value) => (align = value === 'start' || value === 'end' ? value : 'center')"
    />
    <GlassButton :backdrop="scene" @click="show">Show a toast</GlassButton>
  </div>
</template>
