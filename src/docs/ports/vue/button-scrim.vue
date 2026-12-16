<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-vue'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

/** A flat disc of colour: its size, and its box's offsets from the card's edges, in px. */
type Disc = { color: string; size: number; left?: number; right?: number; top?: number; bottom?: number }

const DISCS: Disc[] = [
  { color: '#22d3ee', size: 320, left: -64, top: -96 },
  { color: '#a855f7', size: 288, right: 16, top: -128 },
  { color: '#ec4899', size: 384, right: -80, bottom: -112 },
  { color: '#1d4ed8', size: 320, left: 96, bottom: -160 },
]

/**
 * Paints the words of each element marked `data-paint` where the page laid them out, in its own
 * font, spacing and colour. The element stays where it is, invisible: it holds the layout, and it
 * is what a screen reader reads.
 */
function paintWords(ctx: CanvasRenderingContext2D, root: Element, origin: DOMRect): void {
  const range = document.createRange()
  for (const element of root.querySelectorAll('[data-paint]')) {
    const style = getComputedStyle(element)
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    ctx.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
    ctx.fillStyle = style.color
    for (const node of element.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE) continue
      for (const word of (node.textContent ?? '').matchAll(/\S+/gu)) {
        const start = word.index ?? 0
        range.setStart(node, start)
        range.setEnd(node, start + word[0].length)
        const box = range.getBoundingClientRect()
        const ascent = ctx.measureText(word[0]).fontBoundingBoxAscent
        ctx.fillText(word[0], box.left - origin.left, box.top - origin.top + ascent)
      }
    }
  }
}

/** The backdrop: a dark blue card, the discs, a 35% black scrim over them, and the words on top. */
function paint(canvas: HTMLCanvasElement): void {
  const dpr = window.devicePixelRatio
  const origin = canvas.getBoundingClientRect()
  const { width, height } = origin
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  const card = canvas.parentElement
  if (ctx === null || card === null) return
  ctx.scale(dpr, dpr)
  ctx.fillStyle = '#0b1030'
  ctx.fillRect(0, 0, width, height)
  for (const disc of DISCS) {
    const r = disc.size / 2
    const x = disc.left ?? width - (disc.right ?? 0) - disc.size
    const y = disc.top ?? height - (disc.bottom ?? 0) - disc.size
    ctx.fillStyle = disc.color
    ctx.beginPath()
    ctx.arc(x + r, y + r, r, 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.fillStyle = 'rgb(0 0 0 / 0.35)'
  ctx.fillRect(0, 0, width, height)
  paintWords(ctx, card, origin)
}

// A travel card in strong colour. Everything behind the buttons, from the dark blue ground and
// its four discs to the scrim and the words, is painted on one canvas, and the glass draws from
// that. The card keeps its colours in both themes.
const scene = useTemplateRef<HTMLCanvasElement>('scene')
let stop: (() => void) | undefined

onMounted(() => {
  const canvas = scene.value
  if (canvas === null) return
  const repaint = (): void => {
    paint(canvas)
  }
  // A new size or a late font repaint the canvas; the glass draws again.
  const resize = new ResizeObserver(repaint)
  resize.observe(canvas)
  void document.fonts.ready.then(repaint)
  stop = () => {
    resize.disconnect()
  }
})

onBeforeUnmount(() => {
  stop?.()
})
</script>

<template>
  <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
    <!--
      The card's own background tells the glass it sits on a dark surface: dark
      glass, white text.
    -->
    <div
      class="relative isolate flex h-96 w-full max-w-2xl flex-col items-start justify-end overflow-hidden rounded-3xl bg-[#0b1030] p-8"
    >
      <canvas ref="scene" aria-hidden="true" class="absolute inset-0 -z-10 size-full"></canvas>
      <p
        data-paint
        class="text-xs font-semibold tracking-[0.18em] text-white/70 opacity-0"
      >
        TROMSØ · WINTER SEASON
      </p>
      <h3
        data-paint
        class="mt-2 max-w-sm text-4xl leading-[1.05] font-semibold tracking-tight text-white opacity-0"
      >
        Chase the northern lights
      </h3>
      <div class="mt-6 flex flex-wrap gap-3">
        <GlassButton :backdrop="scene" size="lg" :tint="0.35">
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </template>
          Plan the trip
        </GlassButton>
        <GlassButton :backdrop="scene" size="lg" :tint="0.15" icon-position="start">
          <template #icon>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15L20 12Z" />
            </svg>
          </template>
          Watch the film
        </GlassButton>
      </div>
    </div>
  </div>
</template>
