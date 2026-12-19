import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// Uncontrolled: the slider keeps its own value, which starts from `defaultValue`. `label` names it
// and `showValue` shows the value above the track, its digits rolling to each new one.
export function SliderBasicDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassSlider label="Volume" showValue defaultValue={40} className="w-full max-w-sm" />
    </div>
  )
}
