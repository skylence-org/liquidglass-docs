import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  viewChild,
} from '@angular/core'
import { GlassButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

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

/**
 * The backdrop: the stage's own colour, an orange disc behind each button of the tint row and the
 * name of each row. Colours come from the page, so a theme change repaints it.
 */
function paint(canvas: HTMLCanvasElement): void {
  const dpr = window.devicePixelRatio
  const origin = canvas.getBoundingClientRect()
  canvas.width = Math.round(origin.width * dpr)
  canvas.height = Math.round(origin.height * dpr)
  const ctx = canvas.getContext('2d')
  const stage = canvas.parentElement
  if (ctx === null || stage === null) return
  ctx.scale(dpr, dpr)
  ctx.fillStyle = getComputedStyle(canvas).backgroundColor
  ctx.fillRect(0, 0, origin.width, origin.height)
  ctx.fillStyle = '#ff6b35'
  for (const disc of stage.querySelectorAll('[data-disc]')) {
    const box = disc.getBoundingClientRect()
    ctx.beginPath()
    ctx.arc(box.left + box.width / 2 - origin.left, box.top + box.height / 2 - origin.top, 32, 0, 2 * Math.PI)
    ctx.fill()
  }
  paintWords(ctx, stage, origin)
}

// A row for each prop worth comparing. Clear glass bends nothing but its backdrop, so the stage,
// the discs and the row names are painted on a canvas under the buttons; the names in the page
// stay invisible, holding their place for the layout and for screen readers. Tinted buttons draw
// from their own colour and ignore the canvas.
@Component({
  selector: 'app-button-props',
  imports: [GlassButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-xl bg-stage p-6 sm:p-12"
    >
      <canvas #scene aria-hidden="true" class="absolute inset-0 -z-10 size-full bg-stage"></canvas>
      <div class="flex w-full max-w-xl flex-col gap-10">
        <!--
          material: clear glass bends its backdrop. Tinted glass is the button's own
          background colour, so it needs a class for one and no backdrop at all.
        -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <code
            data-paint
            class="w-20 shrink-0 font-mono text-xs text-neutral-600 opacity-0 dark:text-neutral-400"
          >
            material
          </code>
          <div class="flex flex-wrap items-center gap-2.5">
            <button lgGlassButton [backdrop]="scene" size="lg">Clear</button>
            <button lgGlassButton size="lg" material="tinted" class="bg-blue-600 text-white">Save</button>
            <button lgGlassButton size="lg" material="tinted" class="bg-rose-600 text-white">Delete</button>
            <button
              lgGlassButton
              size="lg"
              material="tinted"
              class="border border-black/15 bg-white text-neutral-900"
            >
              Share
            </button>
          </div>
        </div>
        <!--
          tint: each clear button sits on an orange disc; the higher the tint, the
          less of the disc shows.
        -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <code
            data-paint
            class="w-20 shrink-0 font-mono text-xs text-neutral-600 opacity-0 dark:text-neutral-400"
          >
            tint
          </code>
          <div class="flex flex-wrap items-center gap-2.5">
            @for (tint of [0, 0.25, 0.5, 0.75, 1]; track tint) {
              <span data-disc>
                <button
                  lgGlassButton
                  [backdrop]="scene"
                  size="lg"
                  [tint]="tint"
                  class="w-20 px-0"
                >
                  {{ tint }}
                </button>
              </span>
            }
          </div>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <code
            data-paint
            class="w-20 shrink-0 font-mono text-xs text-neutral-600 opacity-0 dark:text-neutral-400"
          >
            size
          </code>
          <div class="flex flex-wrap items-center gap-2.5">
            <button lgGlassButton size="sm" material="tinted" class="bg-emerald-600 text-white">sm</button>
            <button lgGlassButton size="md" material="tinted" class="bg-emerald-600 text-white">md</button>
            <button lgGlassButton size="lg" material="tinted" class="bg-emerald-600 text-white">lg</button>
            <button lgGlassButton size="xl" material="tinted" class="bg-emerald-600 text-white">xl</button>
          </div>
        </div>
        <!--
          icon: before the label, after it, or alone, and then aria-label gives the
          button its name.
        -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <code
            data-paint
            class="w-20 shrink-0 font-mono text-xs text-neutral-600 opacity-0 dark:text-neutral-400"
          >
            icon
          </code>
          <div class="flex flex-wrap items-center gap-2.5">
            <button lgGlassButton [backdrop]="scene" size="lg" iconPosition="start">
              <svg
                lgIcon
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              Back
            </button>
            <button lgGlassButton size="lg" material="tinted" class="bg-violet-600 text-white">
              Next
              <svg
                lgIcon
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button
              lgGlassButton
              size="lg"
              material="tinted"
              class="w-12 bg-amber-500 px-0 text-neutral-950"
              aria-label="Add"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
        <!--
          pull: held and dragged, a button follows the pointer a little way; pull off
          keeps it where it is.
        -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <code
            data-paint
            class="w-20 shrink-0 font-mono text-xs text-neutral-600 opacity-0 dark:text-neutral-400"
          >
            pull
          </code>
          <div class="flex flex-wrap items-center gap-2.5">
            <button
              lgGlassButton
              size="lg"
              material="tinted"
              class="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            >
              Hold and drag
            </button>
            <button lgGlassButton [backdrop]="scene" size="lg" [pull]="false">Stays put</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ButtonPropsDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const canvas = this.sceneRef().nativeElement
      const repaint = (): void => {
        paint(canvas)
      }
      // The rows wrap as the stage narrows, the theme changes the colours and a late font moves the
      // words: each repaints, and the glass notices the canvas and draws again.
      const resize = new ResizeObserver(repaint)
      const theme = new MutationObserver(repaint)
      resize.observe(canvas)
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
      void document.fonts.ready.then(repaint)
      this.destroyRef.onDestroy(() => {
        resize.disconnect()
        theme.disconnect()
      })
    })
  }
}
