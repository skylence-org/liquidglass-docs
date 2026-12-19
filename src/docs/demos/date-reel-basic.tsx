import '@skylence-ai/liquidglass-react/glass.css'
import { GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Reels for the date and the time that turn through one band: drag, flick, tap, scroll the wheel, or focus a reel and use
// the arrow keys (each reel is a number input). The value is an ISO string, and `onValueChange` runs once a reel has
// come to rest on a new entry. The group needs a name: `aria-label` or `aria-labelledby`.
export function DateReelBasicDemo(): ReactNode {
  const [value, setValue] = useState('2026-12-19T09:30')
  return (
    <div className="flex min-h-[326px] w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDateReel aria-label="Meeting time" defaultValue="2026-12-19T09:30" onValueChange={setValue} />
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {value}
      </p>
    </div>
  )
}
