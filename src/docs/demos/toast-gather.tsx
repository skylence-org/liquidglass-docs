import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassTabs, GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

type Shown = { id: number; gather: boolean }

const MODES = [
  { value: 'gather', label: 'gather' },
  { value: 'still', label: 'gather={false}' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `gather` is on by default: as a toast arrives the page leans in towards it and ripples as it lets go.
// `gather={false}` leaves the page still. Under reduced motion, and where the browser has no WebGL2, the
// page stays still either way. The toaster here stands only for a few seconds after each press, so it does
// not take the toasts of the other examples.
export function ToastGatherDemo(): ReactNode {
  const [gather, setGather] = useState(true)
  const [shown, setShown] = useState<Shown | null>(null)
  useEffect(() => {
    if (shown !== null) toast({ title: shown.gather ? 'The page leans in' : 'The page stays still', duration: 2500 })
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
          {shown === null ? null : <GlassToaster key={shown.id} gather={shown.gather} />}
          <GlassTabs
            aria-label="Gather"
            size="sm"
            options={MODES}
            value={gather ? 'gather' : 'still'}
            onValueChange={(mode) => {
              setGather(mode === 'gather')
            }}
          />
          <GlassButton
            backdrop={scene}
            onClick={() => {
              setShown({ id: (shown?.id ?? 0) + 1, gather })
            }}
          >
            Show a toast
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
