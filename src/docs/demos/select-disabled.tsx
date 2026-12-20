import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const PLANS = [
  { value: 'free', label: 'Free' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise (sold out)', disabled: true },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A disabled option shows dim and cannot be chosen or reached by the arrow keys. `disabled` on the select shuts
// the whole control: its button cannot be focused and its list does not open.
export function SelectDisabledDemo(): ReactNode {
  return (
    <DemoScene>
      {(scene) => (
        <div className="flex flex-col items-center gap-6">
          <GlassSelect label="Plan" defaultValue="free" options={PLANS} backdrop={scene} />
          <GlassSelect
            label="Region"
            defaultValue="eu"
            disabled
            options={[{ value: 'eu', label: 'Europe' }]}
            backdrop={scene}
          />
        </div>
      )}
    </DemoScene>
  )
}
