import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// `disabled` goes to the input: no focus, no toggling, and the glass does not light.
export function SwitchDisabledDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-10">
      <GlassSwitch disabled aria-label="Disabled, off" />
      <GlassSwitch disabled defaultChecked aria-label="Disabled, on" />
    </div>
  )
}
