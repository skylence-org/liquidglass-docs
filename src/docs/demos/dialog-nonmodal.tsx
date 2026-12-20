import '@skylence-ai/liquidglass-react/glass.css'
import { Link02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@skylence-ai/liquidglass-react'
import { useCallback, useEffect, useState, type ReactNode } from 'react'

const PHOTOS = ['#0a84ff', '#ff6b3d', '#ffd60a', '#30d158', '#bf5af2', '#ff375f', '#64d2ff', '#ff9f0a']

/** The album's page colour and its eight photos, painted on the canvas that the glass over them reads as its backdrop. */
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

/** The album's frame: its photos on a canvas, the title and the count over it; `children` gets the canvas once it is in the page. */
function Album({ children }: { children: (backdrop: HTMLCanvasElement) => ReactNode }): ReactNode {
  const [canvas, setCanvas] = useState<HTMLCanvasElement>()
  const attach = useCallback((node: HTMLCanvasElement | null): void => {
    if (node !== null) paint(node)
    setCanvas(node ?? undefined)
  }, [])
  useEffect(() => {
    if (canvas === undefined) return () => {}
    const again = (): void => {
      paint(canvas)
    }
    const resize = new ResizeObserver(again)
    resize.observe(canvas)
    const theme = new MutationObserver(again)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [canvas])
  return (
    <div className="flex min-h-[32rem] w-full items-center justify-center rounded-xl bg-stage p-12">
      <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end justify-center overflow-clip rounded-[28px] bg-white pb-8 text-neutral-900 dark:bg-neutral-900 dark:text-white">
        <canvas ref={attach} aria-hidden className="absolute inset-0 -z-10 size-full bg-white dark:bg-neutral-900" />
        <div aria-hidden className="absolute inset-x-0 top-0 flex items-baseline justify-between px-6 pt-5">
          <span className="text-lg font-semibold tracking-tight">Lisbon, May</span>
          <span className="text-sm opacity-60">8 photos</span>
        </div>
        {canvas === undefined ? null : children(canvas)}
      </div>
    </div>
  )
}

// An album in a frame of its own, as an app preview would be. `inline` keeps the dialog and its dim inside the
// frame (the nearest positioned box), and `modal="trap-focus"` leaves the page around it usable: nothing is made
// inert, but Tab stays inside the pane. The photos are painted on a canvas so the pane's rim and the button can bend
// them; the title and the count are plain text over it.
export function DialogNonmodalDemo(): ReactNode {
  const [copied, setCopied] = useState(false)
  return (
    <Album>
      {(photos) => (
        <GlassDialog modal="trap-focus">
          <GlassDialogTrigger
            backdrop={photos}
            size="lg"
            icon={<HugeiconsIcon icon={Link02Icon} />}
            iconPosition="start"
          >
            {copied ? 'Link copied' : 'Share album'}
          </GlassDialogTrigger>
          <GlassDialogContent inline backdrop={photos}>
            <GlassDialogTitle>Share This Album</GlassDialogTitle>
            <GlassDialogDescription>
              Anyone with the link can see all 8 photos. You can turn it off at any time.
            </GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose>Not Now</GlassDialogClose>
              <GlassDialogClose
                variant="solid"
                onClick={() => {
                  setCopied(true)
                }}
              >
                Copy Link
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
      )}
    </Album>
  )
}
