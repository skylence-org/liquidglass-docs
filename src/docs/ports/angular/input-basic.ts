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
 * The backdrop: the stage's own colour and a fine grid around the glass, each cell drawing its top and left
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
  const left = Math.round((width - COLS * CELL) / 2 - 64)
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

// A GlassInput is a real <input> in a pill of glass, so `id`, `name`, `type` and `placeholder` are the
// input's own and a <label for> works as it does anywhere. Press Subscribe with the field empty, or with text
// that is not an email: the field shakes and the message rises in under it. The messages come right after the
// field, in the same parent: they float over what is below, so the row is laid out by the field and its
// button alone. The button is tinted glass in Apple's system blue.
@Component({
  selector: 'app-input-basic',
  imports: [GlassButton, GlassInput, GlassInputError],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #mail>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="4" />
        <path d="m2.5 8 7.4 3.6a5 5 0 0 0 4.2 0L21.5 8" />
      </svg>
    </ng-template>

    <div
      class="relative isolate flex min-h-[30rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[432px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <div class="@container flex w-full max-w-xl justify-center px-4">
        <form (submit)="submit($event)" class="flex w-full max-w-md flex-col gap-2 @md:flex-row @md:items-center">
          <div class="relative min-w-0 @max-md:pb-10 @md:flex-1">
            <label
              for="subscribe-email"
              class="absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white"
            >
              Email
            </label>
            <div
              lgGlassInput
              id="subscribe-email"
              name="email"
              size="lg"
              type="email"
              required
              autocomplete="email"
              placeholder="you@example.com"
              [clearable]="false"
              [start]="mail"
              [backdrop]="scene"
              class="w-full"
              (valueChange)="subscribed.set(false)"
            ></div>
            <div lgGlassInputError match="valueMissing">Enter your email address.</div>
            <div lgGlassInputError match="typeMismatch">Enter a valid email address.</div>
          </div>
          <div class="@max-md:self-center">
            <button
              lgGlassButton
              type="submit"
              size="lg"
              material="tinted"
              class="bg-[#007AFF] text-white dark:bg-[#0A84FF]"
            >
              {{ subscribed() ? 'Subscribed' : 'Subscribe' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class InputBasicDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly subscribed = signal(false)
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

  submit(event: Event): void {
    event.preventDefault()
    this.subscribed.set(true)
  }
}
