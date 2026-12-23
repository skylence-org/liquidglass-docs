import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

// A readout for a slider: `follow` makes the drums turn with the thumb, and `format` writes the number as a
// percent (the value is a fraction, 0 to 1).
export function CounterSliderDemo(): JSX.Element {
  const [volume, setVolume] = createSignal(40)
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
      <GlassCounter
        value={volume() / 100}
        follow
        format={{ style: 'percent' }}
        class="text-4xl font-semibold text-foreground"
      />
      <GlassSlider label="Volume" value={volume()} onValueChange={setVolume} class="w-full max-w-sm" />
    </div>
  )
}
