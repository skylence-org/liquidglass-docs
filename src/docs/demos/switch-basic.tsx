import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A label and its description focus and toggle the switch: `id` on the input and `htmlFor` on the label. Controlled:
// `checked` is yours and `onCheckedChange` hands you the new state.
export function SwitchBasicDemo(): ReactNode {
  const [on, setOn] = useState(true)
  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="inline-flex items-center gap-3">
        <GlassSwitch id="notifications" checked={on} onCheckedChange={setOn} />
        <label htmlFor="notifications" className="relative flex cursor-pointer flex-col select-none">
          <span className="text-[13px] font-medium text-foreground">Notifications</span>
          <span className="text-[12px] text-muted-foreground">Banners and sounds</span>
        </label>
      </div>
    </div>
  )
}
