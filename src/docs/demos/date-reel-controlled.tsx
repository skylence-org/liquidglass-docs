import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const PRESETS = [
  { label: 'Christmas Eve', value: '2026-12-24T18:00' },
  { label: 'New Year', value: '2027-01-01T00:00' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The page owns the value when it passes `value`: a button turns the reels to a new one, and a reel that comes to rest
// asks for a change through `onValueChange`. A controlled picker shows what `value` says, so the page has to follow.
export function DateReelControlledDemo(): ReactNode {
  const [value, setValue] = useState('2026-12-19T09:30')
  return (
    <DemoScene className="flex-col gap-4 p-6 max-sm:min-h-96">
      {(scene) => (
        <>
          <GlassDateReel aria-label="Reminder" value={value} onValueChange={setValue} />
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PRESETS.map((preset) => (
              <GlassButton
                key={preset.value}
                backdrop={scene}
                disabled={value === preset.value}
                onClick={() => {
                  setValue(preset.value)
                }}
              >
                {preset.label}
              </GlassButton>
            ))}
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {value}
          </p>
        </>
      )}
    </DemoScene>
  )
}
