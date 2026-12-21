import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCounter, GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, useSyncExternalStore, type ReactNode } from 'react'

const DISTANCE: Record<string, number> = { day: 8.4, week: 52.1, month: 214, year: 2480 }

// On a phone under 360px the four large segments are wider than the screen: the small ones fit.
const NARROW = '(max-width: 359px)'
const watchNarrow = (change: () => void): (() => void) => {
  const query = matchMedia(NARROW)
  query.addEventListener('change', change)
  return () => {
    query.removeEventListener('change', change)
  }
}

// Click or drag: the selection slides as a lens that bends the labels it passes. The figure rolls to its new value:
// GlassCounter turns each digit on a drum. The page owns the value (`value` and `onValueChange`).
export function TabsDistanceDemo(): ReactNode {
  const [range, setRange] = useState('week')
  const narrow = useSyncExternalStore(
    watchNarrow,
    () => matchMedia(NARROW).matches,
    () => false,
  )
  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="flex flex-col items-center gap-8">
        <div className="text-center">
          <p className="text-6xl font-semibold tracking-tight text-foreground tabular-nums">
            <GlassCounter value={DISTANCE[range] ?? 0} locales="en-US" />
            <span className="ml-1.5 text-2xl font-medium text-muted-foreground">km</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Distance this {range}</p>
        </div>
        <GlassTabs
          aria-label="Range"
          size={narrow ? 'sm' : 'lg'}
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'day', label: 'Day' },
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'year', label: 'Year' },
          ]}
        />
      </div>
    </div>
  )
}
