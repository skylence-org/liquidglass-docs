import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `value` is the number shown. Its digits roll to each new one, up or down, and only the digits that change move.
export function CounterBasicDemo(): ReactNode {
  const [count, setCount] = useState(7)
  return (
    <DemoScene className="flex-col gap-5 p-6">
      {(scene) => (
        <>
          <GlassCounter value={count} className="text-4xl font-semibold text-foreground" />
          <div className="flex items-center gap-3">
            <GlassButton
              backdrop={scene}
              aria-label="Decrease"
              disabled={count === 0}
              className="w-10 px-0"
              onClick={() => {
                setCount(count - 1)
              }}
            >
              −
            </GlassButton>
            <GlassButton
              backdrop={scene}
              aria-label="Increase"
              className="w-10 px-0"
              onClick={() => {
                setCount(count + 1)
              }}
            >
              +
            </GlassButton>
          </div>
        </>
      )}
    </DemoScene>
  )
}
