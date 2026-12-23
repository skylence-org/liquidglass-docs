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

const PHOTOS = ['#0a84ff', '#ff6b3d', '#ffd60a', '#30d158', '#bf5af2', '#ff375f', '#64d2ff', '#ff9f0a']

/** The album's page colour and its eight photos, painted on the canvas that the glass reads as its backdrop. */
function paint(canvas: HTMLCanvasElement): void {
  const dpr = window.devicePixelRatio
  const { width, height } = canvas.getBoundingClientRect()
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  ctx.scale(dpr, dpr)
  ctx.fillStyle = getComputedStyle(canvas).backgroundColor
  ctx.fillRect(0, 0, width, height)
  const gap = 12
  const photo = { w: (width - 40 - gap * 3) / 4, h: (height - 84 - gap) / 2 }
  PHOTOS.forEach((colour, i) => {
    ctx.fillStyle = colour
    ctx.beginPath()
    ctx.roundRect(20 + (i % 4) * (photo.w + gap), 64 + Math.floor(i / 4) * (photo.h + gap), photo.w, photo.h, 16)
    ctx.fill()
  })
}

/** Paints the photos now, and again at a new size or a theme change; the glass draws again. Returns what stops it. */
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

// An album in a frame of its own, as an app preview would be. `inline` keeps the dialog and its dim inside
// the frame (the nearest positioned box), and `modal="trap-focus"` leaves the page around it usable: nothing
// is made inert, but Tab stays inside the pane. The photos are painted on a canvas so the pane's rim and the
// button can bend them; the title and the count are plain text over it.
@Component({
  selector: 'app-dialog-nonmodal',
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
    <div class="flex min-h-[32rem] w-full items-center justify-center rounded-xl bg-stage p-12">
      <div
        class="relative isolate flex h-[26rem] w-full max-w-xl items-end justify-center overflow-clip rounded-[28px] bg-white pb-8 text-neutral-900 dark:bg-neutral-900 dark:text-white"
      >
        <canvas
          #photos
          aria-hidden="true"
          class="absolute inset-0 -z-10 size-full bg-white dark:bg-neutral-900"
        ></canvas>
        <div aria-hidden="true" class="absolute inset-x-0 top-0 flex items-baseline justify-between px-6 pt-5">
          <span class="text-lg font-semibold tracking-tight">Lisbon, May</span>
          <span class="text-sm opacity-60">8 photos</span>
        </div>
        <ng-container lgGlassDialog modal="trap-focus">
          <button lgGlassButton lgGlassDialogTrigger [backdrop]="photos" size="lg" iconPosition="start">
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
              <path d="m9.5 14.5 5-5M11 6l1.5-1.5a5 5 0 0 1 7 7L18 13M13 18l-1.5 1.5a5 5 0 0 1-7-7L6 11" />
            </svg>
            {{ copied() ? 'Link copied' : 'Share album' }}
          </button>
          <dialog lgGlassDialogContent inline [backdrop]="photos">
            <h2 lgGlassDialogTitle>Share This Album</h2>
            <p lgGlassDialogDescription>Anyone with the link can see all 8 photos. You can turn it off at any time.</p>
            <div lgGlassDialogFooter>
              <button lgGlassDialogClose>Not Now</button>
              <button lgGlassDialogClose variant="solid" (click)="copied.set(true)">Copy Link</button>
            </div>
          </dialog>
        </ng-container>
      </div>
    </div>
  `,
})
export class DialogNonmodalDemo {
  private readonly photosRef = viewChild.required<ElementRef<HTMLCanvasElement>>('photos')
  private readonly destroyRef = inject(DestroyRef)

  readonly copied = signal(false)

  constructor() {
    afterNextRender(() => {
      this.destroyRef.onDestroy(keepPainted(this.photosRef().nativeElement))
    })
  }
}
