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
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLS = 13
const ROWS = 11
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

const QUESTIONS = [
  {
    value: 'hours',
    question: 'When does the fast begin and end?',
    answer: 'It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib.',
  },
  {
    value: 'excused',
    question: 'Who may leave the fast?',
    answer:
      'The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day.',
  },
  {
    value: 'fitr',
    question: 'What is zakat al-fitr?',
    answer:
      'A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid.',
  },
  {
    value: 'zakat',
    question: 'How is zakat worked out?',
    answer: 'One fortieth of the savings above the nisab that have been held for a lunar year.',
  },
]

// `variant="tiles"` is a block of tiles: press a question and its tile steps away from the block, its corners
// round and its height springs open while the answer clears from a blur. Press another and the two move
// together. It needs no list around the items. The default variant is `pills`.
@Component({
  selector: 'app-accordion-variants',
  imports: [GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[30rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[432px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div lgGlassAccordion [backdrop]="scene" variant="tiles" [defaultValue]="['hours']" class="max-w-md">
        @for (item of questions; track item.value) {
          <div lgGlassAccordionItem [value]="item.value">
            <h3 lgGlassAccordionTrigger>{{ item.question }}</h3>
            <div lgGlassAccordionContent>{{ item.answer }}</div>
          </div>
        }
      </div>
    </div>
  `,
})
export class AccordionVariantsDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly questions = QUESTIONS

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
