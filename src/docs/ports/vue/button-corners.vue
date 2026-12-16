<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-vue'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

const LINES = 33

/**
 * The backdrop: the stage's own colour and 33 fine ruled lines from the top edge to the bottom
 * one, in the canvas's text colour. Colours come from the page, so a theme change repaints it.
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
  ctx.fillStyle = style.color
  for (let i = 0; i < LINES; i++) {
    // Each line on a whole device pixel, as the page would lay out a 1 px line.
    ctx.fillRect(0, Math.round(((i * (height - 1)) / (LINES - 1)) * dpr) / dpr, width, 1)
  }
}

// A `rounded-*` class on the button sets the radius the glass is drawn with, clear or tinted. Over
// evenly ruled lines, the bend of the clear one is easy to see where its sides run straight and
// where they turn; the tinted one takes the same corners and no backdrop.
const scene = useTemplateRef<HTMLCanvasElement>('scene')
let stop: (() => void) | undefined

onMounted(() => {
  const canvas = scene.value
  if (canvas === null) return
  const repaint = (): void => {
    paint(canvas)
  }
  // A new size or a theme change repaint the lines; the glass draws again.
  const resize = new ResizeObserver(repaint)
  const theme = new MutationObserver(repaint)
  resize.observe(canvas)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  stop = () => {
    resize.disconnect()
    theme.disconnect()
  }
})

onBeforeUnmount(() => {
  stop?.()
})
</script>

<template>
  <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
    <div
      class="relative isolate flex h-72 w-full max-w-2xl flex-wrap items-center justify-center gap-4 overflow-hidden rounded-3xl"
    >
      <canvas
        ref="scene"
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <GlassButton :backdrop="scene" size="xl" :tint="0.3" class="rounded-2xl" icon-position="start">
        <template #icon>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </template>
        New project
      </GlassButton>
      <GlassButton
        size="xl"
        material="tinted"
        class="rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
      >
        Open
      </GlassButton>
    </div>
  </div>
</template>
