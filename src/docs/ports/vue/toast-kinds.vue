<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton, toast } from '@skylence-ai/liquidglass-vue'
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

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

const KINDS: { name: string; show: () => void }[] = [
  { name: 'Default', show: () => toast('Event created') },
  { name: 'Success', show: () => toast.success('Saved') },
  { name: 'Error', show: () => toast.error({ title: 'Upload failed', description: 'The file is too large.' }) },
  {
    name: 'Loading',
    show: () => {
      const id = toast.loading('Uploading')
      void wait(3000).then(() => toast.dismiss(id))
    },
  },
  {
    name: 'Update',
    show: () => {
      const id = toast.loading('Saving')
      void wait(1200).then(() => {
        if (id !== undefined) toast.update(id, { title: 'Saved', type: 'success', duration: 3000 })
      })
    },
  },
  {
    name: 'Promise',
    show: () => {
      void toast.promise(wait(1500), { loading: 'Saving', success: 'Saved', error: 'Could not save' })
    },
  },
]

// The app has one `GlassToaster`, near its root, and `toast` can be called from anywhere, plain code outside
// any component included. Press the buttons one at a time: the toaster shows three toasts at once and the
// others wait for room. A toast goes by itself after 5 seconds, a `loading` one stays until it is closed,
// `toast.promise` turns its toast into `success` or `error` as the promise settles, and `toast.update`
// changes a toast by its id. An error is announced at once, the others politely.
</script>

<template>
  <div
    class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-wrap gap-3 p-6 max-sm:min-h-[340px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <GlassButton v-for="kind in KINDS" :key="kind.name" :backdrop="scene" @click="kind.show()">{{
      kind.name
    }}</GlassButton>
  </div>
</template>
