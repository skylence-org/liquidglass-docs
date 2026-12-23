<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-vue'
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

type Theme = 'light' | 'dark'

const THEMES = {
  light: { fill: '#f4f4f5', ink: '#18181b', button: 'bg-neutral-900 text-white' },
  dark: { fill: '#18181b', ink: '#f4f4f5', button: 'bg-neutral-100 text-neutral-900' },
}

// `turnTheme(to, control, set)` leans the page in towards the control and a band comes down the screen with
// the new theme behind it. `set` runs once, inside the view transition, so it waits for the render with
// `nextTick`; where nothing can play it runs at once instead, so it is never called twice.
const theme = ref<Theme>('light')
const show = async (next: Theme): Promise<void> => {
  theme.value = next
  await nextTick()
}
const toggle = async (event: MouseEvent): Promise<void> => {
  const control = event.currentTarget as HTMLElement
  const to = theme.value === 'dark' ? 'light' : 'dark'
  try {
    const { turnTheme } = await import('@skylence-ai/liquidglass/page-effects')
    turnTheme(to, control, show)
  } catch {
    await show(to)
  }
}
</script>

<template>
  <div
    class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage p-6 max-sm:min-h-[340px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <div
      class="flex h-32 w-64 flex-col items-center justify-center gap-4 rounded-lg"
      :style="{ background: THEMES[theme].fill, color: THEMES[theme].ink }"
    >
      <p class="text-body-sm font-medium">{{ theme === 'dark' ? 'Dark theme' : 'Light theme' }}</p>
      <GlassButton :key="theme" material="tinted" :class="THEMES[theme].button" @click="toggle">
        Switch theme
      </GlassButton>
    </div>
  </div>
</template>
