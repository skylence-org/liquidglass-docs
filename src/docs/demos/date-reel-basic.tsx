import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const pad = (n: number): string => String(n).padStart(2, '0')
const stamp = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

/** The value moved on: an hour, to tomorrow at nine, or to the next Monday at nine. */
const inAnHour = (value: string): string => stamp(new Date(new Date(value).getTime() + 3_600_000))
const atNine = (value: string, days: number): string => {
  const d = new Date(value)
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return stamp(d)
}
const toMonday = (value: string): number => (8 - new Date(value).getDay()) % 7 || 7

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Reels for the date and the time that turn through one band: drag, flick, tap, scroll the wheel, or focus a reel and use
// the arrow keys (each reel is a number input). The value is an ISO string, and `onValueChange` runs once a reel has
// come to rest on a new entry. The group needs a name: `aria-label` or `aria-labelledby`. The buttons set the value and
// the reels turn to it, one after another; the orange and the violet are tinted glass, the middle one clear.
export function DateReelBasicDemo(): ReactNode {
  const [value, setValue] = useState('2026-12-19T09:30')
  return (
    <DemoScene grid={false} className="min-h-[32rem] flex-col gap-5 p-6">
      {(scene) => (
        <>
          <GlassDateReel aria-label="Meeting time" value={value} onValueChange={setValue} />
          <div className="flex flex-wrap justify-center gap-2">
            <GlassButton
              size="sm"
              material="tinted"
              className="bg-orange-500 text-white"
              onClick={() => {
                setValue(inAnHour(value))
              }}
            >
              In an hour
            </GlassButton>
            <GlassButton
              backdrop={scene}
              size="sm"
              onClick={() => {
                setValue(atNine(value, 1))
              }}
            >
              Tomorrow, 9:00
            </GlassButton>
            <GlassButton
              size="sm"
              material="tinted"
              className="bg-purple-600 text-white"
              onClick={() => {
                setValue(atNine(value, toMonday(value)))
              }}
            >
              Monday, 9:00
            </GlassButton>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {value}
          </p>
        </>
      )}
    </DemoScene>
  )
}
