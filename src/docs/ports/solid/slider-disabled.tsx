import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-solid'
import type { JSX } from 'solid-js'

// `disabled` goes to the input: no focus, no dragging, and the track is dimmed.
export function SliderDisabledDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassSlider label="Volume" showValue disabled defaultValue={60} class="w-full max-w-sm" />
    </div>
  )
}
