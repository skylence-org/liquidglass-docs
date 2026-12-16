import '@skylence-ai/liquidglass-react/glass.css'
import { ArrowLeft02Icon, ArrowRight02Icon, PlusIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'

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

/**
 * The backdrop: the stage's own colour, an orange disc behind each button of the tint row and the
 * name of each row. Colours come from the page, so a theme change repaints it.
 */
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
  ctx.fillStyle = '#ff6b35'
  for (const disc of stage.querySelectorAll('[data-disc]')) {
    const box = disc.getBoundingClientRect()
    ctx.beginPath()
    ctx.arc(box.left + box.width / 2 - origin.left, box.top + box.height / 2 - origin.top, 32, 0, 2 * Math.PI)
    ctx.fill()
  }
  paintWords(ctx, stage, origin)
}

function Row({ prop, children }: { prop: string; children: ReactNode }): ReactNode {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <code data-paint className="w-20 shrink-0 font-mono text-xs text-neutral-600 opacity-0 dark:text-neutral-400">
        {prop}
      </code>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

type SceneProps = { scene: RefObject<HTMLCanvasElement | null> }

function MaterialRow({ scene }: SceneProps): ReactNode {
  // Clear glass bends its backdrop. Tinted glass is the button's own background colour, so it
  // needs a class for one and no backdrop at all.
  return (
    <Row prop="material">
      <GlassButton backdrop={scene} size="lg">
        Clear
      </GlassButton>
      <GlassButton size="lg" material="tinted" className="bg-blue-600 text-white">
        Save
      </GlassButton>
      <GlassButton size="lg" material="tinted" className="bg-rose-600 text-white">
        Delete
      </GlassButton>
      <GlassButton size="lg" material="tinted" className="border border-black/15 bg-white text-neutral-900">
        Share
      </GlassButton>
    </Row>
  )
}

function TintRow({ scene }: SceneProps): ReactNode {
  // Each clear button sits on an orange disc: the higher the tint, the less of the disc shows.
  return (
    <Row prop="tint">
      {[0, 0.25, 0.5, 0.75, 1].map((tint) => (
        <span key={tint} data-disc>
          <GlassButton backdrop={scene} size="lg" tint={tint} className="w-20 px-0">
            {tint}
          </GlassButton>
        </span>
      ))}
    </Row>
  )
}

function SizeRow(): ReactNode {
  return (
    <Row prop="size">
      <GlassButton size="sm" material="tinted" className="bg-emerald-600 text-white">
        sm
      </GlassButton>
      <GlassButton size="md" material="tinted" className="bg-emerald-600 text-white">
        md
      </GlassButton>
      <GlassButton size="lg" material="tinted" className="bg-emerald-600 text-white">
        lg
      </GlassButton>
      <GlassButton size="xl" material="tinted" className="bg-emerald-600 text-white">
        xl
      </GlassButton>
    </Row>
  )
}

function IconRow({ scene }: SceneProps): ReactNode {
  // The icon before the label, after it, or alone, and then aria-label gives the button its name.
  return (
    <Row prop="icon">
      <GlassButton backdrop={scene} size="lg" icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} iconPosition="start">
        Back
      </GlassButton>
      <GlassButton
        size="lg"
        material="tinted"
        className="bg-violet-600 text-white"
        icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
      >
        Next
      </GlassButton>
      <GlassButton size="lg" material="tinted" aria-label="Add" className="w-12 bg-amber-500 px-0 text-neutral-950">
        <HugeiconsIcon icon={PlusIcon} />
      </GlassButton>
    </Row>
  )
}

function PullRow({ scene }: SceneProps): ReactNode {
  // Held and dragged, a button follows the pointer a little way; `pull={false}` keeps it where it is.
  return (
    <Row prop="pull">
      <GlassButton
        size="lg"
        material="tinted"
        className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
      >
        Hold and drag
      </GlassButton>
      <GlassButton backdrop={scene} size="lg" pull={false}>
        Stays put
      </GlassButton>
    </Row>
  )
}

/** The rows: one canvas under the whole example is the backdrop of every clear button. */
function Rows({ scene }: SceneProps): ReactNode {
  return (
    <div className="flex w-full max-w-xl flex-col gap-10">
      <MaterialRow scene={scene} />
      <TintRow scene={scene} />
      <SizeRow />
      <IconRow scene={scene} />
      <PullRow scene={scene} />
    </div>
  )
}

// A row for each prop worth comparing. Clear glass bends nothing but its backdrop, so the stage,
// the discs and the row names are painted on a canvas under the buttons; the names in the page
// stay invisible, holding their place for the layout and for screen readers. Tinted buttons draw
// from their own colour and ignore the canvas.
export function ButtonPropsDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = scene.current
    const repaint = (): void => {
      if (canvas !== null) paint(canvas)
    }
    // The rows wrap as the stage narrows, the theme changes the colours and a late font moves the
    // words: each repaints, and the glass notices the canvas and draws again.
    const resize = new ResizeObserver(repaint)
    const theme = new MutationObserver(repaint)
    if (canvas !== null) resize.observe(canvas)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    void document.fonts.ready.then(repaint)
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [])

  return (
    <div className="relative isolate flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-xl bg-stage p-6 sm:p-12">
      <canvas ref={scene} aria-hidden className="absolute inset-0 -z-10 size-full bg-stage" />
      <Rows scene={scene} />
    </div>
  )
}
