import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A label focuses and toggles the checkbox: `id` on the input and `htmlFor` on the label. The first one is controlled
// (`checked` and `onCheckedChange`); the second keeps its own state and is a `circle` instead of the `rounded` default.
export function CheckboxBasicDemo(): ReactNode {
  const [remember, setRemember] = useState(true)
  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="flex flex-col gap-4">
        <div className="inline-flex items-start gap-3">
          <GlassCheckbox id="remember" checked={remember} onCheckedChange={setRemember} />
          <label
            htmlFor="remember"
            className="flex min-h-[22px] cursor-pointer flex-col justify-center text-[13px] leading-5 font-medium text-foreground select-none"
          >
            Remember this device
          </label>
        </div>
        <div className="inline-flex items-start gap-3">
          <GlassCheckbox id="circle" shape="circle" />
          <label
            htmlFor="circle"
            className="flex min-h-[22px] cursor-pointer flex-col justify-center text-[13px] leading-5 font-medium text-foreground select-none"
          >
            Circle
          </label>
        </div>
      </div>
    </div>
  )
}
