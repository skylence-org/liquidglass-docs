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
  GlassCheckbox,
  GlassDialog,
  type GlassDialogChange,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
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

// An alert that asks before it deletes: `lgGlassDialogIcon` sits above the title, the title says what will
// happen and the answer that does it is the main one (`value="confirm"`), not a red one. The dialog is
// controlled, so the page decides when to ask: once "Don't ask again" is ticked, the next press empties the
// trash at once.
@Component({
  selector: 'app-dialog-trash',
  imports: [
    GlassButton,
    GlassCheckbox,
    GlassDialog,
    GlassDialogClose,
    GlassDialogContent,
    GlassDialogDescription,
    GlassDialogFooter,
    GlassDialogIcon,
    GlassDialogTitle,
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
      <button lgGlassButton [backdrop]="scene" size="lg" iconPosition="start" (click)="press()">
        @if (emptied()) {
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
            <path d="M4 3v5h5M4.6 8a9 9 0 1 1-1 6.5" />
          </svg>
        } @else {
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
            <path d="M3 6h18M8 6l1-3h6l1 3M5 6l1 15h12l1-15M10 11v6M14 11v6" />
          </svg>
        }
        {{ emptied() ? 'Put them back' : 'Empty Trash' }}
      </button>
      <ng-container lgGlassDialog alert [open]="asked()" (openChangeDetails)="hear($event)">
        <dialog lgGlassDialogContent [tint]="0.9">
          <div lgGlassDialogIcon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18M8 6l1-3h6l1 3M5 6l1 15h12l1-15M10 11v6M14 11v6" />
            </svg>
          </div>
          <h2 lgGlassDialogTitle>Empty the trash?</h2>
          <p lgGlassDialogDescription>Three boards will be deleted for good. You can’t undo this.</p>
          <div class="flex items-center gap-2">
            <span lgGlassCheckbox id="trash-suppress" size="sm" [(checked)]="suppress"></span>
            <label for="trash-suppress" class="text-ui font-medium">Don’t ask again</label>
          </div>
          <div lgGlassDialogFooter>
            <button lgGlassDialogClose>Cancel</button>
            <button lgGlassDialogClose variant="solid" value="confirm">Empty Trash</button>
          </div>
        </dialog>
      </ng-container>
    </div>
  `,
})
export class DialogTrashDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly asked = signal(false)
  readonly emptied = signal(false)
  readonly suppress = signal(false)
  private asking = true

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  press(): void {
    if (this.emptied()) this.emptied.set(false)
    else if (this.asking) this.asked.set(true)
    else this.emptied.set(true)
  }

  hear({ open, returnValue }: GlassDialogChange): void {
    this.asked.set(open)
    if (open || returnValue !== 'confirm') return
    this.emptied.set(true)
    if (this.suppress()) this.asking = false
  }
}
