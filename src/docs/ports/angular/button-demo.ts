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

const COLS = 13
const ROWS = 7
const CELL = 40

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number): number => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/**
 * The backdrop: the stage's own colour and a fine grid centred on the glass, each cell drawing its
 * top and left line, fainter the further it is from the glass. Colours come from the stage, so
 * the grid follows the theme.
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

// Clear glass bends whatever sits behind it: here, only a fine grid centred on the glass, on the
// stage's own colour. Watch its lines bend at the rim. The button is a real <button>: the pointer,
// focus, Space and Enter are the browser's, and the glass answers them.
@Component({
  selector: 'app-button-demo',
  imports: [GlassButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <button lgGlassButton [backdrop]="scene" size="xl" [tint]="0" iconPosition="start">
        <svg lgIcon viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7 4.5v15L20 12Z" />
        </svg>
        Play
      </button>
    </div>
  `,
})
export class ButtonDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const canvas = this.sceneRef().nativeElement
      const repaint = (): void => {
        paint(canvas)
      }
      // A theme change repaints the grid; the glass notices the canvas and draws again.
      const theme = new MutationObserver(repaint)
      paint(canvas)
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
      this.destroyRef.onDestroy(() => {
        theme.disconnect()
      })
    })
  }
}
