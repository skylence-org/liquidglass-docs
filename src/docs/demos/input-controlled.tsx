import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassInput } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The page owns the text when it passes `value` with `onChange`. The clear button inside the field and the buttons
// below it all change the same state.
export function InputControlledDemo(): ReactNode {
  const [value, setValue] = useState('Liquid')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <div className="flex w-full max-w-xs flex-col items-center gap-4 px-4">
            <GlassInput
              aria-label="Title"
              placeholder="Title"
              value={value}
              backdrop={scene}
              onChange={(event) => {
                setValue(event.currentTarget.value)
              }}
              className="w-full"
            />
            <div className="flex items-center gap-3">
              <GlassButton
                backdrop={scene}
                tint={0.2}
                onClick={() => {
                  setValue('Liquid glass')
                }}
              >
                Fill in
              </GlassButton>
              <GlassButton
                backdrop={scene}
                tint={0.2}
                disabled={value === ''}
                onClick={() => {
                  setValue('')
                }}
              >
                Empty
              </GlassButton>
            </div>
          </div>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {value.length} {value.length === 1 ? 'character' : 'characters'}
          </p>
        </>
      )}
    </DemoScene>
  )
}
