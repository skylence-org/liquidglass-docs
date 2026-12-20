import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const OPTIONS = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'same-day', label: 'Same day' },
  { value: 'pickup', label: 'Pickup (closed today)', disabled: true },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A native <select> sits underneath, so the label, the form and `required` are the browser's; the button and the
// list in front are glass and take the arrows, Home, End and typing. Open it: the list swells out of the button.
export function SelectBasicDemo(): ReactNode {
  const [value, setValue] = useState('')
  return (
    <DemoScene className="min-h-[30rem]" gridOffset={[0, 14]}>
      {(scene) => (
        <GlassSelect
          label="Delivery"
          placeholder="Choose a speed"
          options={OPTIONS}
          value={value}
          onValueChange={setValue}
          backdrop={scene}
        />
      )}
    </DemoScene>
  )
}
