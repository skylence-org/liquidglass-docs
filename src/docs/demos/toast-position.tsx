import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassTabs, GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const SIDES = ['top', 'bottom'] as const
const ALIGNS = ['start', 'center', 'end'] as const
type Shown = { id: number; side: (typeof SIDES)[number]; align: (typeof ALIGNS)[number] }

const SIDE_OPTIONS = SIDES.map((side) => ({ value: side, label: side }))
const ALIGN_OPTIONS = ALIGNS.map((align) => ({ value: align, label: align }))

function Choices({
  side,
  align,
  onSide,
  onAlign,
}: {
  side: (typeof SIDES)[number]
  align: (typeof ALIGNS)[number]
  onSide: (side: (typeof SIDES)[number]) => void
  onAlign: (align: (typeof ALIGNS)[number]) => void
}): ReactNode {
  return (
    <>
      <GlassTabs
        aria-label="Side"
        size="sm"
        options={SIDE_OPTIONS}
        value={side}
        onValueChange={(value) => {
          onSide(value === 'top' ? 'top' : 'bottom')
        }}
      />
      <GlassTabs
        aria-label="Align"
        size="sm"
        options={ALIGN_OPTIONS}
        value={align}
        onValueChange={(value) => {
          onAlign(value === 'start' || value === 'end' ? value : 'center')
        }}
      />
    </>
  )
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `side` is the edge the stack stands on and `align` where along it: start, center or end. The toaster here
// stands only for a few seconds after each press, so it does not take the toasts of the other examples.
export function ToastPositionDemo(): ReactNode {
  const [side, setSide] = useState<(typeof SIDES)[number]>('bottom')
  const [align, setAlign] = useState<(typeof ALIGNS)[number]>('center')
  const [shown, setShown] = useState<Shown | null>(null)
  useEffect(() => {
    if (shown !== null) toast({ title: `${shown.side} ${shown.align}`, duration: 2500 })
    const gone =
      shown === null
        ? undefined
        : setTimeout(() => {
            setShown(null)
          }, 3200)
    return () => {
      clearTimeout(gone)
    }
  }, [shown])
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          {shown === null ? null : <GlassToaster key={shown.id} side={shown.side} align={shown.align} />}
          <Choices side={side} align={align} onSide={setSide} onAlign={setAlign} />
          <GlassButton
            backdrop={scene}
            onClick={() => {
              setShown({ id: (shown?.id ?? 0) + 1, side, align })
            }}
          >
            Show a toast
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
