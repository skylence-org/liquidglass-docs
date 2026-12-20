import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const SIZES = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The page owns `value`, so the buttons and the list change the same state. `''` is the value that means nothing
// is chosen, and the placeholder comes back.
export function SelectControlledDemo(): ReactNode {
  const [size, setSize] = useState('medium')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <div className="flex flex-col items-center gap-4">
            <GlassSelect
              label="Size"
              placeholder="Pick a size"
              options={SIZES}
              value={size}
              onValueChange={setSize}
              backdrop={scene}
            />
            <div className="flex gap-3">
              <GlassButton
                backdrop={scene}
                tint={0.2}
                onClick={() => {
                  setSize('large')
                }}
              >
                Large
              </GlassButton>
              <GlassButton
                backdrop={scene}
                tint={0.2}
                onClick={() => {
                  setSize('')
                }}
              >
                Clear
              </GlassButton>
            </div>
          </div>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Value: {size === '' ? 'nothing chosen' : size}
          </p>
        </>
      )}
    </DemoScene>
  )
}
