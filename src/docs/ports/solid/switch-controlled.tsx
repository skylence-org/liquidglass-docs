import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

// Controlled: `checked` is yours and `onCheckedChange` hands you the new state.
export function SwitchControlledDemo(): JSX.Element {
  const [wifi, setWifi] = createSignal(true)
  return (
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-4">
      <GlassSwitch id="wifi" checked={wifi()} onCheckedChange={setWifi} />
      <label for="wifi" class="w-24 text-body-sm font-medium text-foreground">
        Wi-Fi {wifi() ? 'on' : 'off'}
      </label>
    </div>
  )
}
