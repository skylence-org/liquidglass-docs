<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-vue'
import { type ComponentPublicInstance, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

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

// The wave's four colours, from the back of it to its front: deep, vivid, light, pale.
const GREEN = ['#009646', '#35ba00', '#8ceb5a', '#c4ff78']

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

async function turn(control: HTMLElement | null, pay: () => unknown): Promise<void> {
  const work = wait(600)
  try {
    const { sweepFrom, sweepPage } = await import('@skylence-ai/liquidglass/page-effects')
    const played = control !== null && sweepPage({ ...sweepFrom(control, 'center'), colors: GREEN, work, change: pay })
    await work
    if (!played) await pay()
  } catch {
    await pay()
  }
}

// Press it: the button waits on the payment (a timer here), lands its success, and a wave of colour opens
// from under it over the whole screen with the next page behind it. `sweepPage` turns the page behind the
// wave. `sweepFrom` reads the button for where the wave starts ('center' is a ring out of it), `work` is what
// the wave waits on and `change` turns the page: it runs once, inside the view transition, so it waits for
// the render with `nextTick`. `false` means nothing played (no view transitions, a hidden page, a sweep
// already on the screen) and `change` was not called. The effects load on the first press, so a visitor who
// never presses does not pay for them. A new `reset-key` hands the button back to idle.
const paid = ref(false)
const order = ref(0)
const pay = async (): Promise<void> => {
  paid.value = true
  await nextTick()
}
const button = useTemplateRef<ComponentPublicInstance>('button')
const checkout = (): Promise<void> => turn(button.value?.$el ?? null, pay)
const back = (): void => {
  paid.value = false
  order.value = order.value + 1
}
</script>

<template>
  <div
    class="relative isolate flex min-h-[28rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-6 text-center max-sm:min-h-[400px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <p class="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
      {{ paid ? 'Paid' : '$48.00' }}
    </p>
    <GlassActionButton
      :reset-key="order"
      size="lg"
      material="tinted"
      class="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
      pending-label="Paying"
      success-label="Paid"
      ref="button"
      @action="checkout"
    >
      <template #icon>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </template>
      Pay now
    </GlassActionButton>
    <p class="h-10 text-sm text-neutral-600 dark:text-neutral-400">
      <button
        v-if="paid"
        type="button"
        class="cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
        @click="back"
      >
        Back to the order
      </button>
      <template v-else>Two tickets, Friday at 20:00</template>
    </p>
  </div>
</template>
