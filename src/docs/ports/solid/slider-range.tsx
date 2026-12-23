import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-solid'
import type { JSX } from 'solid-js'

// `min`, `max` and `step` are the input's own. The value is always a multiple of `step` from `min`,
// and `min` can be negative.
export function SliderRangeDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
      <GlassSlider label="0 to 100" showValue defaultValue={50} class="w-full max-w-sm" />
      <GlassSlider
        label="-50 to 50, step 10"
        showValue
        min={-50}
        max={50}
        step={10}
        defaultValue={-20}
        class="w-full max-w-sm"
      />
      <GlassSlider
        label="0 to 1, step 0.1"
        showValue
        min={0}
        max={1}
        step={0.1}
        defaultValue={0.3}
        class="w-full max-w-sm"
      />
    </div>
  )
}
