import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-solid'
import type { JSX } from 'solid-js'

// `disabled` goes to the input: no focus, no toggling, and the glass does not light.
export function SwitchDisabledDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-10">
      <GlassSwitch disabled aria-label="Disabled, off" />
      <GlassSwitch disabled defaultChecked aria-label="Disabled, on" />
    </div>
  )
}
