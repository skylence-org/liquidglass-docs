import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassInput } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `disabled` on the input, or on a <fieldset> around it, dims the field and takes it out of the tab order. The button
// sits outside the fieldset, so it still works while the fieldset is disabled.
export function InputDisabledDemo(): ReactNode {
  const [locked, setLocked] = useState(true)
  return (
    <DemoScene>
      {(scene) => (
        <>
          <div className="flex w-full max-w-xs flex-col items-center gap-4 px-4">
            <fieldset disabled={locked} className="flex w-full min-w-0 flex-col gap-4">
              <GlassInput aria-label="First name" defaultValue="Ada" backdrop={scene} className="w-full" />
              <GlassInput aria-label="Last name" defaultValue="Lovelace" backdrop={scene} className="w-full" />
            </fieldset>
            <GlassButton
              backdrop={scene}
              tint={0.2}
              onClick={() => {
                setLocked(!locked)
              }}
            >
              {locked ? 'Unlock the form' : 'Lock the form'}
            </GlassButton>
          </div>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {locked ? 'The fields are locked' : 'The fields can be edited'}
          </p>
        </>
      )}
    </DemoScene>
  )
}
