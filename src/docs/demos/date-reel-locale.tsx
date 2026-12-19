import '@skylence-ai/liquidglass-react/glass.css'
import { GlassDateReel } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// `locale` sets the language of the month names and the order of the reels, `hourCycle` a 12 or 24 hour clock (the
// locale's by default), and `minuteStep` the minutes between two entries: 1, 5, 10, 15 or 30. `mode="time"` is the time alone.
export function DateReelLocaleDemo(): ReactNode {
  return (
    <div className="flex min-h-[822px] w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
      <GlassDateReel aria-label="Start, in German" locale="de" hourCycle={24} defaultValue="2026-12-19T09:30" />
      <GlassDateReel
        aria-label="Start, in American English"
        locale="en-US"
        hourCycle={12}
        defaultValue="2026-12-19T09:30"
      />
      <GlassDateReel aria-label="Alarm, every 15 minutes" mode="time" minuteStep={15} defaultValue="07:45" />
    </div>
  )
}
