import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const PLANS = [
  { value: 'free', label: 'Free' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise (sold out)', disabled: true },
]

// A disabled option shows dim and cannot be chosen or reached by the arrow keys. `disabled` on the select shuts
// the whole control: its button cannot be focused and its list does not open.
export function SelectDisabledDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
      <GlassSelect label="Plan" defaultValue="free" options={PLANS} className="w-full max-w-xs" />
      <GlassSelect
        label="Region"
        defaultValue="eu"
        disabled
        options={[{ value: 'eu', label: 'Europe' }]}
        className="w-full max-w-xs"
      />
    </div>
  )
}
