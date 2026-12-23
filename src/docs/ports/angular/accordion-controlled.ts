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
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
  GlassButton,
} from '@skylence-ai/liquidglass-angular'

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

const ITEMS = [
  { value: 'shipping', title: 'Shipping', text: 'Orders leave the warehouse in two working days.' },
  { value: 'returns', title: 'Returns', text: 'Send anything back within thirty days.' },
  { value: 'warranty', title: 'Warranty', text: 'Every product has two years of cover.' },
]

// Controlled: `[(value)]` keeps the list of open items in a signal of yours. Setting it yourself, as the
// buttons do, opens and closes the items. Previous, Next and Close step from card to card; they show while a
// card is open.
@Component({
  selector: 'app-accordion-controlled',
  imports: [
    GlassAccordion,
    GlassAccordionClose,
    GlassAccordionContent,
    GlassAccordionItem,
    GlassAccordionList,
    GlassAccordionNext,
    GlassAccordionPrevious,
    GlassAccordionTrigger,
    GlassButton,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[30rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-4 p-6"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div lgGlassAccordion [backdrop]="scene" [(value)]="open">
        <div class="mb-3 flex gap-2">
          <span lgGlassAccordionPrevious [backdrop]="scene"></span>
          <span lgGlassAccordionNext [backdrop]="scene"></span>
          <span lgGlassAccordionClose [backdrop]="scene"></span>
        </div>
        <div lgGlassAccordionList>
          @for (item of items; track item.value) {
            <div lgGlassAccordionItem [value]="item.value">
              <h3 lgGlassAccordionTrigger>{{ item.title }}</h3>
              <div lgGlassAccordionContent>{{ item.text }}</div>
            </div>
          }
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button lgGlassButton [backdrop]="scene" (click)="open.set(['warranty'])">Open Warranty</button>
        <button lgGlassButton [backdrop]="scene" (click)="open.set([])">Close all</button>
      </div>
      <p role="status" class="h-5 text-ui text-muted-foreground">
        {{ open().length === 0 ? 'Nothing open' : 'Open: ' + open().join(', ') }}
      </p>
    </div>
  `,
})
export class AccordionControlledDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly items = ITEMS
  readonly open = signal<string[]>(['returns'])

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }
}
