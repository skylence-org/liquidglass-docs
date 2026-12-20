import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The page owns the value when it passes `value` with `onValueChange`: the buttons and the tabs move the same state.
export function TabsControlledDemo(): ReactNode {
  const [value, setValue] = useState('week')
  const at = OPTIONS.findIndex((option) => option.value === value)
  const go = (step: number): void => {
    const next = OPTIONS[at + step]
    if (next !== undefined) setValue(next.value)
  }
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <GlassTabs aria-label="Range" options={OPTIONS} value={value} onValueChange={setValue} />
          <div className="flex items-center gap-3">
            <GlassButton
              backdrop={scene}
              disabled={at <= 0}
              onClick={() => {
                go(-1)
              }}
            >
              Previous
            </GlassButton>
            <GlassButton
              backdrop={scene}
              disabled={at >= OPTIONS.length - 1}
              onClick={() => {
                go(1)
              }}
            >
              Next
            </GlassButton>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            Showing the {value}
          </p>
        </>
      )}
    </DemoScene>
  )
}
