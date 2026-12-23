<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton, sweepNavigate } from '@skylence-ai/liquidglass-vue'
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

const COLS = 13
const ROWS = 7
const CELL = 40

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number): number => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/**
 * The backdrop: the stage's own colour and a fine grid centred on the stage, each cell drawing its top and left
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

const ROUTES = [
  { path: '/inbox', title: 'Inbox', fill: '#3291FF', ink: '#ffffff' },
  { path: '/sent', title: 'Sent', fill: '#30d158', ink: '#000000' },
  { path: '/drafts', title: 'Drafts', fill: '#ff9f0a', ink: '#000000' },
]

// `sweepNavigate(router, to, control, options)` calls your router's `push` behind the wave and waits for
// Vue's render of the new route, so the wave is drawn over the page it made. The router here is a ref and a
// function that sets it; in an app it is your own, `useRouter()` from vue-router or Nuxt. It resolves with
// whether the sweep played.
const path = ref('/inbox')
const router = {
  push: (to: string): void => {
    path.value = to
  },
  currentRoute: path,
}
const route = computed(() => ROUTES.find((candidate) => candidate.path === path.value) ?? ROUTES[0]!)
const visit = (event: MouseEvent, to: string): Promise<boolean> =>
  sweepNavigate(router, to, event.currentTarget as HTMLElement, { from: 'top' })
</script>

<template>
  <div
    class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-5 p-6 max-sm:min-h-[340px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <div class="flex flex-wrap justify-center gap-3">
      <GlassButton
        v-for="link in ROUTES"
        :key="`${link.path}-${link.path === path}`"
        :backdrop="link.path === path ? undefined : scene"
        :material="link.path === path ? 'tinted' : undefined"
        :aria-current="link.path === path ? 'page' : undefined"
        :class="link.path === path && 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'"
        @click="visit($event, link.path)"
      >
        {{ link.title }}
      </GlassButton>
    </div>
    <div
      class="flex h-20 w-56 flex-col items-center justify-center gap-1 rounded-lg"
      :style="{ background: route.fill, color: route.ink }"
    >
      <p class="text-body-sm font-medium">{{ route.title }}</p>
      <p class="text-ui">{{ route.path }}</p>
    </div>
  </div>
</template>
