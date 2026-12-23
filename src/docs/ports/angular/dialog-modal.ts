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
  GlassButton,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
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

// Press it: the page dims and a pane of glass rises in the middle of the screen, a little past its size, then
// settled. A real <dialog>: the page behind it is inert and focus stays inside. Escape, Cancel or a press
// outside closes it and gives focus back to the button. A form with method="dialog" closes the dialog when it
// is submitted, and only if it is valid.
@Component({
  selector: 'app-dialog-modal',
  imports: [
    GlassButton,
    GlassDialog,
    GlassDialogClose,
    GlassDialogContent,
    GlassDialogDescription,
    GlassDialogFooter,
    GlassDialogTitle,
    GlassDialogTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative isolate flex min-h-[28rem] w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[400px]"
    >
      <canvas
        #scene
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
      ></canvas>
      <ng-container lgGlassDialog>
        <button lgGlassButton lgGlassDialogTrigger [backdrop]="scene" size="lg" iconPosition="start">
          <svg
            lgIcon
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4 20l1-5L16 4l4 4L9 19ZM14 6l4 4" />
          </svg>
          {{ name() }}
        </button>
        <dialog lgGlassDialogContent [tint]="0.9">
          <h2 lgGlassDialogTitle>Rename Board</h2>
          <p lgGlassDialogDescription>Everyone on the team will see the new name.</p>
          <form method="dialog" class="flex flex-col gap-4" #form (submit)="rename(form)">
            <input
              name="name"
              aria-label="Board name"
              [value]="name()"
              required
              autocomplete="off"
              class="-mx-2 h-12 rounded-full bg-current/8 px-5 outline-none placeholder:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
            />
            <div lgGlassDialogFooter>
              <button lgGlassDialogClose>Cancel</button>
              <button lgGlassDialogClose type="submit" variant="solid">Save</button>
            </div>
          </form>
        </dialog>
      </ng-container>
    </div>
  `,
})
export class DialogModalDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly name = signal('Spring launch')

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  rename(form: HTMLFormElement): void {
    const value = new FormData(form).get('name')
    if (typeof value === 'string') this.name.set(value.trim())
  }
}
