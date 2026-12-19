import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// Uncontrolled: the checkbox keeps its own state, which starts from `defaultChecked`. With no
// visible label, each one names itself with `aria-label`.
export function CheckboxBasicDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-10">
      <GlassCheckbox aria-label="Unchecked" />
      <GlassCheckbox aria-label="Checked" defaultChecked />
    </div>
  )
}
