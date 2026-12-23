import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core'
import { GlassSearch } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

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

const APPS = [
  { value: 'calendar', label: 'Calendar', keywords: ['hijri'] },
  { value: 'maps', label: 'Maps' },
  { value: 'notes', label: 'Notes' },
  { value: 'prayer-times', label: 'Prayer times', keywords: ['salah', 'adhan'] },
  { value: 'qibla', label: 'Qibla', keywords: ['compass', 'kaaba'] },
  { value: 'quran', label: 'Quran', keywords: ['mushaf'] },
]

const PEOPLE = [
  { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
  { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
  { value: 'musab', label: 'Musab ibn Umayr', description: 'Envoy to Medina' },
  { value: 'umar', label: 'Umar ibn al-Khattab', description: 'Al-Faruq' },
]

const ACTIONS = [
  { value: 'new-note', label: 'New note', keywords: ['create', 'write'] },
  { value: 'sadaqah', label: 'Give sadaqah', keywords: ['charity', 'donate'] },
  { value: 'mute', label: 'Mute for prayer', keywords: ['silence', 'quiet'] },
  { value: 'night', label: 'Night mode', keywords: ['dark'] },
]

// The layers are what the field looks in. A layer with `items` is ranked as you type, and the best match
// completes the text (Tab or the right arrow take it). `search` answers later: here the Files layer, half a
// second on. A layer's `icon` is a template, since it stands in several places at once. Click the field and
// wait: its layers bud off the end as droplets. Type "n" and they melt back in. `[limit]="3"` keeps the list
// inside the stage; choose a result and the field empties.
@Component({
  selector: 'app-search-basic',
  imports: [GlassSearch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #appsIcon>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z" />
      </svg>
    </ng-template>
    <ng-template #filesIcon>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M3 5h6l3 3h9v12H3Z" />
      </svg>
    </ng-template>
    <ng-template #peopleIcon>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M19 15a7 7 0 0 1 3 6" />
      </svg>
    </ng-template>
    <ng-template #actionsIcon>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />
      </svg>
    </ng-template>

    <div
      class="relative isolate flex min-h-[36rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[528px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div
        lgGlassSearch
        label="Search"
        [placeholder]="opened() === null ? 'Search' : 'Opened ' + opened() + '. Search again'"
        [limit]="3"
        [backdrop]="scene"
        class="w-[calc(100%-2rem)] max-w-md"
        [action]="open"
        [layers]="[
          { value: 'apps', label: 'Apps', icon: appsIcon, items: apps },
          { value: 'files', label: 'Files', icon: filesIcon, search: findFiles },
          { value: 'people', label: 'People', icon: peopleIcon, items: people },
          { value: 'actions', label: 'Actions', icon: actionsIcon, items: actions },
        ]"
      ></div>
    </div>
  `,
})
export class SearchBasicDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly apps = APPS
  readonly people = PEOPLE
  readonly actions = ACTIONS
  readonly findFiles = findFiles
  readonly opened = signal<string | null>(null)
  readonly open = (item: { label: string }): void => {
    this.opened.set(item.label)
  }

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
