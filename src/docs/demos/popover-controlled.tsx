import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassButton,
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The page owns `open`. The trigger, Escape, a press outside and a close part only ask through `onOpenChange`
// (with the reason); the popover opens or shuts when the page says so, and the page can open it itself.
export function PopoverControlledDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [why, setWhy] = useState('Not opened yet')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <GlassPopover
              open={open}
              onOpenChange={(next, details) => {
                setOpen(next)
                setWhy(next ? 'Open' : `Closed by ${details.reason}`)
              }}
            >
              <GlassPopoverTrigger backdrop={scene}>Details</GlassPopoverTrigger>
              <GlassPopoverContent>
                <GlassPopoverTitle>Build 214</GlassPopoverTitle>
                <GlassPopoverDescription>Passed all checks 4 minutes ago.</GlassPopoverDescription>
                <GlassPopoverClose>Close</GlassPopoverClose>
              </GlassPopoverContent>
            </GlassPopover>
            <GlassButton
              backdrop={scene}
              tint={0.2}
              onClick={() => {
                setOpen(true)
                setWhy('Opened by the page')
              }}
            >
              Open from the page
            </GlassButton>
          </div>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {why}
          </p>
        </>
      )}
    </DemoScene>
  )
}
