import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A tab with `disabled` cannot be chosen and the arrow keys skip it. Here the button turns Billing on and off;
// if Billing is the chosen tab when it goes off, the choice moves back to Account.
export function TabsDisabledDemo(): ReactNode {
  const [value, setValue] = useState('account')
  const [billing, setBilling] = useState(false)
  const options = [
    { value: 'account', label: 'Account' },
    { value: 'billing', label: 'Billing', disabled: !billing },
    { value: 'team', label: 'Team' },
  ]
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <GlassTabs aria-label="Settings" options={options} value={value} onValueChange={setValue} />
          <GlassButton
            backdrop={scene}
            onClick={() => {
              if (billing && value === 'billing') setValue('account')
              setBilling(!billing)
            }}
          >
            {billing ? 'Turn Billing off' : 'Turn Billing on'}
          </GlassButton>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            Chosen: {value}
          </p>
        </>
      )}
    </DemoScene>
  )
}
