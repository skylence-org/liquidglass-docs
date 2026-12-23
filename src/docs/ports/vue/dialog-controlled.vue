<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import {
  GlassButton,
  GlassDialog,
  type GlassDialogChange,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@skylence-ai/liquidglass-vue'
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

// Controlled: `open` is yours, and a request to open or close changes nothing until you set it.
// `@open-change` says why: `trigger`, `escape`, `outside`, `close` or `form`. Here an outside press is
// refused, so only Escape and the buttons close it. With nothing to refuse, `v-model:open` is all it takes.
const shown = ref(false)
const note = ref('Closed')
const show = (): void => {
  shown.value = true
  note.value = 'Open'
}
const decide = (open: boolean, details: GlassDialogChange): void => {
  if (details.reason === 'outside') {
    note.value = 'A press outside was refused'
    return
  }
  shown.value = open
  note.value = open ? 'Open' : `Closed by ${details.reason}`
}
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
    <GlassButton :backdrop="scene" :tint="0.2" @click="show">Open it</GlassButton>
    <GlassDialog :open="shown" @open-change="decide">
      <GlassDialogContent :tint="0.9">
        <GlassDialogTitle>You decide</GlassDialogTitle>
        <GlassDialogDescription>Press outside: nothing happens. Escape and the button close it.</GlassDialogDescription>
        <GlassDialogFooter>
          <GlassDialogClose variant="solid">Close</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
    <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ note }}</p>
  </div>
</template>
