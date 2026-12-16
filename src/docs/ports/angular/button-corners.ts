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

const LINES = 33

/**
 * The backdrop: the stage's own colour and 33 fine ruled lines from the top edge to the bottom
 * one, in the canvas's text colour. Colours come from the page, so a theme change repaints it.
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
  ctx.fillStyle = style.color
  for (let i = 0; i < LINES; i++) {
    // Each line on a whole device pixel, as the page would lay out a 1 px line.
    ctx.fillRect(0, Math.round(((i * (height - 1)) / (LINES - 1)) * dpr) / dpr, width, 1)
  }
}

// A `rounded-*` class on the button sets the radius the glass is drawn with, clear or tinted. Over
// evenly ruled lines, the bend of the clear one is easy to see where its sides run straight and
// where they turn; the tinted one takes the same corners and no backdrop.
@Component({
  selector: 'app-button-corners',
  imports: [GlassButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div
        class="relative isolate flex h-72 w-full max-w-2xl flex-wrap items-center justify-center gap-4 overflow-hidden rounded-3xl"
      >
        <canvas
          #scene
          aria-hidden="true"
          class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
        ></canvas>
        <button
          lgGlassButton
          [backdrop]="scene"
          size="xl"
          [tint]="0.3"
          class="rounded-2xl"
          iconPosition="start"
        >
          <svg
            lgIcon
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          New project
        </button>
        <button
          lgGlassButton
          size="xl"
          material="tinted"
          class="rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
        >
          Open
        </button>
      </div>
    </div>
  `,
})
export class ButtonCornersDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const canvas = this.sceneRef().nativeElement
      const repaint = (): void => {
        paint(canvas)
      }
      // A new size or a theme change repaint the lines; the glass draws again.
      const resize = new ResizeObserver(repaint)
      const theme = new MutationObserver(repaint)
      resize.observe(canvas)
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
      this.destroyRef.onDestroy(() => {
        resize.disconnect()
        theme.disconnect()
      })
    })
  }
}
