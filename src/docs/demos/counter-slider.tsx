import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A readout for a slider: `follow` makes the drums turn with the thumb, and `format` writes the number as a
// percent (the value is a fraction, 0 to 1).
export function CounterSliderDemo(): ReactNode {
  const [volume, setVolume] = useState(40)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
      <GlassCounter
        value={volume / 100}
        follow
        format={{ style: 'percent' }}
        className="text-4xl font-semibold text-foreground"
      />
      <GlassSlider label="Volume" value={volume} onValueChange={setVolume} className="w-full max-w-sm" />
    </div>
  )
}
