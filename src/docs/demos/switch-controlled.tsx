import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Controlled: `checked` is yours and `onCheckedChange` hands you the new state.
export function SwitchControlledDemo(): ReactNode {
  const [wifi, setWifi] = useState(true)
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-4">
      <GlassSwitch id="wifi" checked={wifi} onCheckedChange={setWifi} />
      <label htmlFor="wifi" className="w-24 text-body-sm font-medium text-foreground">
        Wi-Fi {wifi ? 'on' : 'off'}
      </label>
    </div>
  )
}
