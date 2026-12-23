<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-vue'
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

const FILES = [
  'Friday khutbah notes.md',
  'Hajj checklist.pdf',
  'Nawawi forty hadith.pdf',
  'Ramadan plan.md',
  'Sirah reading list.md',
  'Zakat sheet.xlsx',
]

/** The Files layer answers half a second later. The signal fires when the text changes. */
const findFiles = (
  query: string,
  signal: AbortSignal,
): Promise<{ value: string; label: string; description: string }[]> =>
  new Promise((resolve) => {
    const timer = setTimeout(() => {
      const found = FILES.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
      resolve(found.map((name) => ({ value: name, label: name, description: 'Documents' })))
    }, 500)
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
    })
  })

const ICONS: Record<string, string> = {
  apps: 'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  files: 'M3 5h6l3 3h9v12H3Z',
  people: 'M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M19 15a7 7 0 0 1 3 6',
  actions: 'M13 2 4 14h7l-1 8 9-12h-7Z',
}

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'apps',
    label: 'Apps',
    items: [
      { value: 'calendar', label: 'Calendar', keywords: ['hijri'] },
      { value: 'maps', label: 'Maps' },
      { value: 'notes', label: 'Notes' },
      { value: 'prayer-times', label: 'Prayer times', keywords: ['salah', 'adhan'] },
      { value: 'qibla', label: 'Qibla', keywords: ['compass', 'kaaba'] },
      { value: 'quran', label: 'Quran', keywords: ['mushaf'] },
    ],
  },
  { value: 'files', label: 'Files', search: findFiles },
  {
    value: 'people',
    label: 'People',
    items: [
      { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
      { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
      { value: 'musab', label: 'Musab ibn Umayr', description: 'Envoy to Medina' },
      { value: 'umar', label: 'Umar ibn al-Khattab', description: 'Al-Faruq' },
    ],
  },
  {
    value: 'actions',
    label: 'Actions',
    items: [
      { value: 'new-note', label: 'New note', keywords: ['create', 'write'] },
      { value: 'sadaqah', label: 'Give sadaqah', keywords: ['charity', 'donate'] },
      { value: 'mute', label: 'Mute for prayer', keywords: ['silence', 'quiet'] },
      { value: 'night', label: 'Night mode', keywords: ['dark'] },
    ],
  },
]

// The layers are what the field looks in. A layer with `items` is ranked as you type, and the best match
// completes the text (Tab or the right arrow take it). `search` answers later: here the Files layer, half a
// second on. The `icon` slot draws the icon of a layer and of its results. Click the field and wait: its
// layers bud off the end as droplets. Type "n" and they melt back in. `:limit="3"` keeps the list inside the
// stage; choose a result and the field empties.
const opened = ref<string | null>(null)
const open = (item: { label: string }): void => {
  opened.value = item.label
}
</script>

<template>
  <div
    class="relative isolate flex min-h-[36rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[528px]"
  >
    <canvas
      ref="scene"
      aria-hidden="true"
      class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
    ></canvas>
    <GlassSearch
      label="Search"
      :placeholder="opened === null ? 'Search' : 'Opened ' + opened + '. Search again'"
      :limit="3"
      :backdrop="scene"
      class="w-[calc(100%-2rem)] max-w-md"
      @action="open"
      :layers="LAYERS"
    >
      <template #icon="{ layer }">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path :d="ICONS[layer.value]" />
        </svg>
      </template>
    </GlassSearch>
  </div>
</template>
