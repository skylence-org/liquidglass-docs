import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// Uncontrolled: the switch keeps its own state, which starts from `defaultChecked`. With no
// visible label, each one names itself with `aria-label`.
export function SwitchBasicDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-10">
      <GlassSwitch aria-label="Off" />
      <GlassSwitch aria-label="On" defaultChecked />
    </div>
  )
}
