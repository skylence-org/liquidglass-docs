<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import {
  GlassButton,
  GlassCheckbox,
  GlassDialog,
  type GlassDialogChange,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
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

// An alert that asks before it deletes: `GlassDialogIcon` sits above the title, the title says what will
// happen and the answer that does it is the main one (`value="confirm"`), not a red one. The dialog is
// controlled, so the page decides when to ask: once "Don't ask again" is ticked, the next press empties the
// trash at once.
const asked = ref(false)
const emptied = ref(false)
const suppress = ref(false)
let asking = true
const press = (): void => {
  if (emptied.value) emptied.value = false
  else if (asking) asked.value = true
  else emptied.value = true
}
const hear = (open: boolean, details: GlassDialogChange): void => {
  asked.value = open
  if (open || details.returnValue !== 'confirm') return
  emptied.value = true
  if (suppress.value) asking = false
}
</script>

<template>
  <div
    class="relative isolate flex min-h-[28rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[400px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <GlassButton :backdrop="scene" size="lg" icon-position="start" @click="press">
      <template #icon>
        <svg
          v-if="emptied"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 3v5h5M4.6 8a9 9 0 1 1-1 6.5" />
        </svg>
        <svg
          v-else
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
      </template>
      {{ emptied ? 'Put them back' : 'Empty Trash' }}
    </GlassButton>
    <GlassDialog alert :open="asked" @open-change="hear">
      <GlassDialogContent :tint="0.9">
        <GlassDialogIcon>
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
        </GlassDialogIcon>
        <GlassDialogTitle>Empty the trash?</GlassDialogTitle>
        <GlassDialogDescription>Three boards will be deleted for good. You can’t undo this.</GlassDialogDescription>
        <div class="flex items-center gap-2">
          <GlassCheckbox id="trash-suppress" size="sm" v-model:checked="suppress" />
          <label for="trash-suppress" class="text-ui font-medium">Don’t ask again</label>
        </div>
        <GlassDialogFooter>
          <GlassDialogClose>Cancel</GlassDialogClose>
          <GlassDialogClose variant="solid" value="confirm">Empty Trash</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  </div>
</template>
