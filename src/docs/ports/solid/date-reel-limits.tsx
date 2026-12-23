import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassDateReel } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

// `mode="date"` leaves out the time. `min` and `max` are the earliest and the latest value, and they also set
// where the year reel begins and ends (it runs from 100 years back to 20 years ahead otherwise): the reels
// stop at them.
export function DateReelLimitsDemo(): JSX.Element {
  const [value, setValue] = createSignal('2026-12-19')
  return (
    <div class="flex min-h-[326px] w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDateReel
        aria-label="Delivery date"
        mode="date"
        min="2026-03-01"
        max="2026-12-31"
        value={value()}
        onValueChange={setValue}
      />
      <p role="status" class="h-5 text-ui text-muted-foreground">
        {value()}, between 2026-03-01 and 2026-12-31
      </p>
    </div>
  )
}
