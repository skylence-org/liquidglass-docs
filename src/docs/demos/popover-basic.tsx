import '@skylence-ai/liquidglass-react/glass.css'
import { AlarmClockIcon, MoonIcon, SunriseIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const TIMES = [
  { id: 'hour', label: 'In an hour', icon: AlarmClockIcon },
  { id: 'tonight', label: 'Tonight at 8', icon: MoonIcon },
  { id: 'tomorrow', label: 'Tomorrow morning', icon: SunriseIcon },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Press it: the button lets go of its label and unfolds, right where it is, into the popover (`over="center"`). The button opens and
// shuts it; Escape, a press outside and a `GlassPopoverClose` shut it too. Pick a time and it folds back into the
// button, which now says what you picked.
export function PopoverBasicDemo(): ReactNode {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <DemoScene className="min-h-[36rem]">
      {(scene) => (
        <GlassPopover>
          <GlassPopoverTrigger backdrop={scene} className="h-12 text-[15px]">
            <HugeiconsIcon icon={AlarmClockIcon} />
            {TIMES.find((time) => time.id === picked)?.label ?? 'Remind me'}
          </GlassPopoverTrigger>
          <GlassPopoverContent over="center">
            <GlassPopoverTitle>Remind me</GlassPopoverTitle>
            <GlassPopoverDescription>We will send one notification, then leave you alone.</GlassPopoverDescription>
            <div className="flex flex-col gap-1.5">
              {TIMES.map(({ id, label, icon }) => (
                <GlassPopoverClose
                  key={id}
                  className="justify-start px-4"
                  onClick={() => {
                    setPicked(id)
                  }}
                >
                  <HugeiconsIcon icon={icon} />
                  {label}
                </GlassPopoverClose>
              ))}
            </div>
          </GlassPopoverContent>
        </GlassPopover>
      )}
    </DemoScene>
  )
}
