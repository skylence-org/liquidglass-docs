import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// `disabled` goes to the input: no focus, no dragging, and the track is dimmed.
export function SliderDisabledDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassSlider label="Volume" showValue disabled defaultValue={60} className="w-full max-w-sm" />
    </div>
  )
}
