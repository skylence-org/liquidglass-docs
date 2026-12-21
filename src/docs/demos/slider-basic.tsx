import '@skylence-ai/liquidglass-react/glass.css'
import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Controlled: `value` is yours and `onValueChange` hands you the new one. The label and the value above the track and the
// icons beside it are plain markup around the slider: `id` and `htmlFor` name it, and GlassCounter rolls the digits.
export function SliderBasicDemo(): ReactNode {
  const [brightness, setBrightness] = useState(40)
  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="flex w-full max-w-sm flex-col gap-2">
        <div className="flex items-center justify-between px-1 text-[13px] font-medium">
          <label htmlFor="brightness" className="text-foreground">
            Brightness
          </label>
          <GlassCounter value={brightness} follow className="text-muted-foreground" />
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
          <HugeiconsIcon icon={Moon02Icon} className="size-4 shrink-0" />
          <GlassSlider id="brightness" value={brightness} onValueChange={setBrightness} className="flex-1" />
          <HugeiconsIcon icon={Sun03Icon} className="size-4 shrink-0" />
        </div>
      </div>
    </div>
  )
}
