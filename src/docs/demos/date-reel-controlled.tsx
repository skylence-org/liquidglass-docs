import '@skylence-ai/liquidglass-react/glass.css'
import { GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

const PRESETS = [
  { label: 'Christmas Eve', value: '2026-12-24T18:00' },
  { label: 'New Year', value: '2027-01-01T00:00' },
]

// The page owns the value when it passes `value`: a button turns the reels to a new one, and a reel that comes to rest
// asks for a change through `onValueChange`. A controlled picker shows what `value` says, so the page has to follow.
export function DateReelControlledDemo(): ReactNode {
  const [value, setValue] = useState('2026-12-19T09:30')
  return (
    <div className="flex min-h-[378px] w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDateReel aria-label="Reminder" value={value} onValueChange={setValue} />
      <div className="flex flex-wrap items-center justify-center gap-3">
        {PRESETS.map((preset) => (
          <button
            key={preset.value}
            type="button"
            disabled={value === preset.value}
            onClick={() => {
              setValue(preset.value)
            }}
            className={BUTTON}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {value}
      </p>
    </div>
  )
}
