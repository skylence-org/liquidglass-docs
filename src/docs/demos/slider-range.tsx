import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// `min`, `max` and `step` are the input's own. The value is always a multiple of `step` from `min`,
// and `min` can be negative.
export function SliderRangeDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
      <GlassSlider label="0 to 100" showValue defaultValue={50} className="w-full max-w-sm" />
      <GlassSlider
        label="-50 to 50, step 10"
        showValue
        min={-50}
        max={50}
        step={10}
        defaultValue={-20}
        className="w-full max-w-sm"
      />
      <GlassSlider
        label="0 to 1, step 0.1"
        showValue
        min={0}
        max={1}
        step={0.1}
        defaultValue={0.3}
        className="w-full max-w-sm"
      />
    </div>
  )
}
