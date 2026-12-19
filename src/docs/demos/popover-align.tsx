import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const ALIGNS = ['start', 'center', 'end'] as const

// `align` lines the popover up with the start, the middle or the end of its button along the side it lies on.
// `over` lays it over the button instead of beside it: `edge` from the button's edge, `center` round its middle.
export function PopoverAlignDemo(): ReactNode {
  return (
    <div className="flex min-h-64 w-full flex-wrap items-center justify-center gap-3 rounded-xl bg-stage p-6">
      {ALIGNS.map((align) => (
        <GlassPopover key={align}>
          <GlassPopoverTrigger>{align}</GlassPopoverTrigger>
          <GlassPopoverContent align={align} className="w-40">
            <GlassPopoverTitle>Align: {align}</GlassPopoverTitle>
            <GlassPopoverDescription>Lined up with the {align} of the button.</GlassPopoverDescription>
          </GlassPopoverContent>
        </GlassPopover>
      ))}
      <GlassPopover>
        <GlassPopoverTrigger>over</GlassPopoverTrigger>
        <GlassPopoverContent over="edge" className="w-40">
          <GlassPopoverTitle>Over the button</GlassPopoverTitle>
          <GlassPopoverDescription>It starts at the button's edge.</GlassPopoverDescription>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}
