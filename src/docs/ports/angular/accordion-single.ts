import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  viewChild,
} from '@angular/core'
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLS = 15
const ROWS = 13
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

const PILLARS = [
  {
    value: 'shahada',
    title: 'Shahada',
    text: 'The testimony that there is no god but Allah, and that Muhammad is His messenger.',
  },
  {
    value: 'salah',
    title: 'Salah',
    text: 'Five prayers a day, at dawn, noon, afternoon, sunset and night, facing the Kaaba.',
  },
  { value: 'zakat', title: 'Zakat', text: 'One fortieth of the savings held for a year, given to those in need.' },
  { value: 'sawm', title: 'Sawm', text: 'The fast of Ramadan: no food or drink from dawn until sunset, for a month.' },
  {
    value: 'hajj',
    title: 'Hajj',
    text: 'The pilgrimage to Mecca, once in a lifetime for those who are able to make it.',
  },
]

// Press a pill: it grows into a card with its text while the others make room. One item is open at a time:
// opening another closes the open one. The arrows step from card to card; the cross, or Escape, hands the
// card back to its pill.
@Component({
  selector: 'app-accordion-single',
  imports: [
    GlassAccordion,
    GlassAccordionClose,
    GlassAccordionContent,
    GlassAccordionItem,
    GlassAccordionList,
    GlassAccordionNext,
    GlassAccordionPrevious,
    GlassAccordionTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[40rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage p-6 sm:p-12 max-sm:min-h-[592px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div lgGlassAccordion [backdrop]="scene" class="flex h-[34rem] w-full max-w-xl items-center gap-4 px-4 sm:gap-6">
        <div class="flex flex-col gap-5">
          <span lgGlassAccordionPrevious [backdrop]="scene" aria-label="Previous pillar"></span>
          <span lgGlassAccordionNext [backdrop]="scene" aria-label="Next pillar"></span>
        </div>
        <div lgGlassAccordionList aria-label="The five pillars of Islam">
          @for (pillar of pillars; track pillar.value) {
            <div lgGlassAccordionItem [value]="pillar.value">
              <h3 lgGlassAccordionTrigger>{{ pillar.title }}</h3>
              <div lgGlassAccordionContent>
                <p><span class="font-medium">{{ pillar.title }}.</span> {{ pillar.text }}</p>
              </div>
            </div>
          }
        </div>
        <div class="absolute end-4 top-4">
          <span lgGlassAccordionClose [backdrop]="scene" aria-label="Close"></span>
        </div>
      </div>
    </div>
  `,
})
export class AccordionSingleDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly pillars = PILLARS

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
