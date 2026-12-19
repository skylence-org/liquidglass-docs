import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// `disabled` goes to the input: no focus, no toggling, and a press does not light the glass. A disabled
// `<fieldset>` disables every checkbox inside it the same way.
export function CheckboxDisabledDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
      <div className="flex items-center gap-10">
        <GlassCheckbox disabled aria-label="Disabled, unchecked" />
        <GlassCheckbox disabled defaultChecked aria-label="Disabled, checked" />
      </div>
      <fieldset disabled className="flex items-center gap-10 border-0 p-0">
        <legend className="sr-only">Disabled fieldset</legend>
        <GlassCheckbox aria-label="In a disabled fieldset, unchecked" />
        <GlassCheckbox defaultChecked aria-label="In a disabled fieldset, checked" />
      </fieldset>
    </div>
  )
}
