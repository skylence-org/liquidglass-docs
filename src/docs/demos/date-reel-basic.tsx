import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const pad = (n: number): string => String(n).padStart(2, '0')
const stamp = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

/** From now, on every press: the top of the next hour (a multiple of the 5 minute step), tomorrow at nine, or the next Monday at nine. */
const inAnHour = (): string => {
  const d = new Date(Date.now() + 3_600_000)
  d.setMinutes(0, 0, 0)
  return stamp(d)
}
const atNine = (days: number): string => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return stamp(d)
}
const nextMonday = (): number => (8 - new Date().getDay()) % 7 || 7
const lang = (): string | undefined => document.documentElement.lang || undefined
const STATUS_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Reels for the date and the time that turn through one band: drag, flick, tap, scroll the wheel, or focus a reel and use
// the arrow keys (each reel is a number input). The value is an ISO string, and `onValueChange` runs once a reel has
// come to rest on a new entry. The group needs a name: `aria-label` or `aria-labelledby`. The buttons set the value and
// the reels turn to it, one after another; the orange and the violet are tinted glass, the middle one clear.
type Backdrop = ComponentProps<typeof GlassButton>['backdrop']

function Chips({ scene, setValue }: { scene: Backdrop; setValue: (value: string) => void }): ReactNode {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <GlassButton
        size="sm"
        material="tinted"
        className="bg-orange-500 text-white"
        onClick={() => {
          setValue(inAnHour())
        }}
      >
        In an hour
      </GlassButton>
      <GlassButton
        backdrop={scene}
        size="sm"
        onClick={() => {
          setValue(atNine(1))
        }}
      >
        Tomorrow, 9:00
      </GlassButton>
      <GlassButton
        size="sm"
        material="tinted"
        className="bg-purple-600 text-white"
        onClick={() => {
          setValue(atNine(nextMonday()))
        }}
      >
        Monday, 9:00
      </GlassButton>
    </div>
  )
}

export function DateReelBasicDemo(): ReactNode {
  // A fixed first value keeps the server and client render the same; tomorrow at nine is set once mounted.
  const [value, setValue] = useState('2026-12-19T09:30')
  // Set once a reel has come to rest, so only in the browser.
  const [when, setWhen] = useState<string | null>(null)
  useEffect(() => {
    setValue(atNine(1))
  }, [])
  const onRest = (next: string): void => {
    setValue(next)
    setWhen(next)
  }
  return (
    <DemoScene grid={false} className="min-h-[32rem] flex-col gap-5 p-6">
      {(scene) => (
        <>
          <GlassDateReel aria-label="Meeting time" minuteStep={5} value={value} onValueChange={onRest} />
          <Chips scene={scene} setValue={onRest} />
          <p role="status" className="h-5 text-ui text-muted-foreground tabular-nums">
            {when === null ? '' : new Date(when).toLocaleString(lang(), STATUS_FORMAT)}
          </p>
        </>
      )}
    </DemoScene>
  )
}
