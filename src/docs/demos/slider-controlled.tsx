import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSlider } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Controlled: `value` is yours and `onValueChange` hands you the new one. Setting it yourself,
// as the buttons do, moves the thumb and the digits.
export function SliderControlledDemo(): ReactNode {
  const [volume, setVolume] = useState(40)
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <GlassSlider label="Volume" showValue value={volume} onValueChange={setVolume} className="w-full max-w-sm" />
          <div className="flex items-center gap-3">
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setVolume(0)
              }}
            >
              Mute
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setVolume(100)
              }}
            >
              Max
            </GlassButton>
          </div>
        </>
      )}
    </DemoScene>
  )
}
