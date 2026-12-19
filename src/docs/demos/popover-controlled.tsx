import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// The page owns `open`. The trigger, Escape, a press outside and a close part only ask through `onOpenChange`
// (with the reason); the popover opens or shuts when the page says so, and the page can open it itself.
export function PopoverControlledDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [why, setWhy] = useState('Not opened yet')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassPopover
          open={open}
          onOpenChange={(next, details) => {
            setOpen(next)
            setWhy(next ? 'Open' : `Closed by ${details.reason}`)
          }}
        >
          <GlassPopoverTrigger>Details</GlassPopoverTrigger>
          <GlassPopoverContent>
            <GlassPopoverTitle>Build 214</GlassPopoverTitle>
            <GlassPopoverDescription>Passed all checks 4 minutes ago.</GlassPopoverDescription>
            <GlassPopoverClose>Close</GlassPopoverClose>
          </GlassPopoverContent>
        </GlassPopover>
        <button
          type="button"
          onClick={() => {
            setOpen(true)
            setWhy('Opened by the page')
          }}
          className={BUTTON}
        >
          Open from the page
        </button>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {why}
      </p>
    </div>
  )
}
