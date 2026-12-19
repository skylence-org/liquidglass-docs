import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// A label focuses and toggles the checkbox: `id` on the input and `htmlFor` on the label.
export function CheckboxLabelDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-3">
      <GlassCheckbox id="terms" />
      <label htmlFor="terms" className="text-body-sm font-medium text-foreground">
        I agree to the terms
      </label>
    </div>
  )
}
