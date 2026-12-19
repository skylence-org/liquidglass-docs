import '@skylence-ai/liquidglass-react/glass.css'
import { GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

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
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassTabs aria-label="Settings" options={options} value={value} onValueChange={setValue} />
      <button
        type="button"
        onClick={() => {
          if (billing && value === 'billing') setValue('account')
          setBilling(!billing)
        }}
        className={BUTTON}
      >
        {billing ? 'Turn Billing off' : 'Turn Billing on'}
      </button>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chosen: {value}
      </p>
    </div>
  )
}
