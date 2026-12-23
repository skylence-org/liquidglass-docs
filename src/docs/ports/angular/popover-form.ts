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
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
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

// A form inside the popover. `[(open)]` is there so that a valid submit can shut it. Save is a submit button,
// not a close part: the browser blocks the submit while the `required` field is empty, so the popover stays
// open until it is filled. `lgGlassPopoverClose` is the cancel.
@Component({
  selector: 'app-popover-form',
  imports: [GlassButton, GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger],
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
      <ng-container lgGlassPopover [(open)]="open">
        <button lgGlassButton lgGlassPopoverTrigger [backdrop]="scene">Rename</button>
        <div lgGlassPopoverContent>
          <form class="flex flex-col gap-3" #form (submit)="submit($event, form)">
            <h2 lgGlassPopoverTitle>Rename the board</h2>
            <input
              name="name"
              required
              aria-label="Board name"
              placeholder="Board name"
              class="h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground"
            />
            <div class="flex justify-end gap-2">
              <button lgGlassPopoverClose>Cancel</button>
              <button lgGlassButton type="submit" material="tinted" class="bg-[#0a84ff] text-white">Save</button>
            </div>
          </form>
        </div>
      </ng-container>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ name() }}</p>
    </div>
  `,
})
export class PopoverFormDemo {
  private readonly sceneRef = viewChild.required<ElementRef<HTMLCanvasElement>>('scene')
  private readonly destroyRef = inject(DestroyRef)

  readonly open = signal(false)
  readonly name = signal('No name yet')

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.sceneRef().nativeElement))
    })
  }

  submit(event: Event, form: HTMLFormElement): void {
    event.preventDefault()
    const value = new FormData(form).get('name')
    if (typeof value === 'string') this.name.set(`Named ${value}`)
    this.open.set(false)
  }
}
