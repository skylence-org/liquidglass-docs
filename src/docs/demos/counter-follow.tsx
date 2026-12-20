import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// By default the drums always turn onward, like a counter. `follow` turns them the way the value went, up
// or down, like a readout.
export function CounterFollowDemo(): ReactNode {
  const [value, setValue] = useState(50)
  return (
    <DemoScene className="flex-col gap-5 p-6">
      {(scene) => (
        <>
          <div className="flex items-start gap-12">
            <div className="flex flex-col items-center gap-2">
              <GlassCounter value={value} className="text-4xl font-semibold text-foreground" />
              <span className="text-ui text-muted-foreground">Onward</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <GlassCounter value={value} follow className="text-4xl font-semibold text-foreground" />
              <span className="text-ui text-muted-foreground">Follow</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <GlassButton
              backdrop={scene}
              disabled={value < 10}
              onClick={() => {
                setValue(value - 10)
              }}
            >
              Down 10
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setValue(value + 10)
              }}
            >
              Up 10
            </GlassButton>
          </div>
        </>
      )}
    </DemoScene>
  )
}
