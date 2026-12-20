import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const SIDES = ['top', 'right', 'bottom', 'left'] as const

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `side` is where the popover lies against its button (`bottom` by default); `align` lines it up along that side
// and `sideOffset` sets the gap. It flips to the other side, or slides along it, when there is no room.
export function PopoverPlacementDemo(): ReactNode {
  return (
    <DemoScene className="flex-wrap gap-3">
      {(scene) =>
        SIDES.map((side) => (
          <GlassPopover key={side}>
            <GlassPopoverTrigger backdrop={scene}>{side}</GlassPopoverTrigger>
            <GlassPopoverContent side={side} className="w-40">
              <GlassPopoverTitle>Side: {side}</GlassPopoverTitle>
              <GlassPopoverDescription>It flips when the page has no room on this side.</GlassPopoverDescription>
            </GlassPopoverContent>
          </GlassPopover>
        ))
      }
    </DemoScene>
  )
}
