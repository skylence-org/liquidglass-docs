import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const SIDES = ['top', 'right', 'bottom', 'left'] as const

// `side` is where the popover lies against its button (`bottom` by default); `align` lines it up along that side
// and `sideOffset` sets the gap. It flips to the other side, or slides along it, when there is no room.
export function PopoverPlacementDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full flex-wrap items-center justify-center gap-3 rounded-xl bg-stage p-6">
      {SIDES.map((side) => (
        <GlassPopover key={side}>
          <GlassPopoverTrigger>{side}</GlassPopoverTrigger>
          <GlassPopoverContent side={side} className="w-40">
            <GlassPopoverTitle>Side: {side}</GlassPopoverTitle>
            <GlassPopoverDescription>It flips when the page has no room on this side.</GlassPopoverDescription>
          </GlassPopoverContent>
        </GlassPopover>
      ))}
    </div>
  )
}
