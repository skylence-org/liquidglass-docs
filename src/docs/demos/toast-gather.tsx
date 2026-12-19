import '@skylence-ai/liquidglass-react/glass.css'
import { GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

type Shown = { id: number; gather: boolean }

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
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      {shown === null ? null : <GlassToaster key={shown.id} gather={shown.gather} />}
      <div className="flex gap-2">
        {[true, false].map((on) => (
          <button
            key={String(on)}
            type="button"
            aria-pressed={gather === on}
            onClick={() => {
              setGather(on)
            }}
            className="h-8 cursor-pointer rounded-full bg-muted px-3 text-ui font-medium text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {on ? 'gather' : 'gather={false}'}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          setShown({ id: (shown?.id ?? 0) + 1, gather })
        }}
        className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
      >
        Show a toast
      </button>
    </div>
  )
}
