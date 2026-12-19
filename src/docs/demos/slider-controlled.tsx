import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Controlled: `value` is yours and `onValueChange` hands you the new one. Setting it yourself,
// as the buttons do, moves the thumb and the digits.
export function SliderControlledDemo(): ReactNode {
  const [volume, setVolume] = useState(40)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassSlider label="Volume" showValue value={volume} onValueChange={setVolume} className="w-full max-w-sm" />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setVolume(0)
          }}
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          Mute
        </button>
        <button
          type="button"
          onClick={() => {
            setVolume(100)
          }}
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          Max
        </button>
      </div>
    </div>
  )
}
