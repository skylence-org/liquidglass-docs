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
import { GlassButton, GlassInput, GlassInputError } from '@skylence-ai/liquidglass-angular'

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

// A GlassInputError goes right after its field, in the same parent, and `match` names the validity flag it is
// the message for. A failed submit shakes the field and brings the pill in under it; the pill takes no room,
// so the field's wrapper leaves the space under it (`pb-10`).
@Component({
  selector: 'app-input-error',
  imports: [GlassButton, GlassInput, GlassInputError],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <form #form (submit)="submit($event, form)" class="flex w-full max-w-xs flex-col items-center gap-2 px-4">
        <div class="flex w-full flex-col gap-1.5 pb-10">
          <label for="email-error" class="text-body-sm font-medium text-foreground">Email</label>
          <div
            lgGlassInput
            id="email-error"
            name="email"
            type="email"
            required
            placeholder="ada@example.com"
            [backdrop]="scene"
            class="w-full"
          ></div>
          <div lgGlassInputError match="valueMissing">Enter your email.</div>
          <div lgGlassInputError match="typeMismatch">That does not look like an email.</div>
        </div>
        <button lgGlassButton type="submit" material="tinted" class="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Subscribe
        </button>
      </form>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ sent() }}</p>
    </div>
  `,
})
export class InputErrorDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly sent = signal('Not sent yet')
  private readonly field = viewChild.required(GlassInput)

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
      // `invalid` does not bubble, so it is heard on the input itself: the browser's own bubble would cover
      // the pill.
      this.field()
        .nativeInput()
        .nativeElement.addEventListener('invalid', (event) => {
          event.preventDefault()
        })
    })
  }

  submit(event: Event, form: HTMLFormElement): void {
    event.preventDefault()
    const email = new FormData(form).get('email')
    this.sent.set(typeof email === 'string' ? `Sent ${email}` : 'Sent nothing')
  }
}
