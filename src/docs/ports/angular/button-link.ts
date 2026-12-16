import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  viewChild,
} from '@angular/core'
import { GlassDirective } from '@skylence-ai/liquidglass-angular'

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

/** The backdrop: the stage's own colour and the two lines of text, in the page's colours. The link needs none. */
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
  paintWords(ctx, stage, origin)
}

// Your own <a> (or a router's Link) dressed as the button: its data attributes give it the
// button's layout, size and material, and the `lgGlass` directive draws the glass on it, tinted by the violet
// class. A press that does not move is a click, and a click is plain navigation.
@Component({
  selector: 'app-button-link',
  imports: [GlassDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-xl bg-stage p-6 sm:p-12"
    >
      <canvas #scene aria-hidden="true" class="absolute inset-0 -z-10 size-full bg-stage"></canvas>
      <div class="flex flex-col items-center gap-6 text-center">
        <div>
          <p
            data-paint
            class="text-3xl font-semibold tracking-tight text-neutral-900 opacity-0 dark:text-white"
          >
            Start building
          </p>
          <p
            data-paint
            class="mt-2 text-base text-neutral-600 opacity-0 dark:text-neutral-400"
          >
            Everything you need is in the docs.
          </p>
        </div>
        <a
          lgGlass
          href="/docs"
          data-glass
          data-glass-button
          data-glass-size="lg"
          data-glass-material="tinted"
          class="bg-violet-600 text-white"
          material="tinted"
          [interactive]="true"
          [pull]="true"
        >
          Read the docs
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  `,
})
export class ButtonLinkDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const canvas = this.sceneRef().nativeElement
      const repaint = (): void => {
        paint(canvas)
      }
      // A new size, a theme change or a late font each repaint the canvas; the glass draws again.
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
