import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// A popover is a small glass surface that opens against its button, in the top layer above the page. The button
// opens and shuts it; Escape, a press outside and a `GlassPopoverClose` shut it too, with focus back on the button.
export function PopoverBasicDemo(): ReactNode {
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassPopover>
        <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
        <GlassPopoverContent>
          <GlassPopoverTitle>Remind me</GlassPopoverTitle>
          <GlassPopoverDescription>We will send a note about this board tomorrow at nine.</GlassPopoverDescription>
          <GlassPopoverClose variant="solid">Got it</GlassPopoverClose>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}
