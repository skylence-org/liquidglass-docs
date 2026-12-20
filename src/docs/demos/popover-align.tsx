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

const ALIGNS = ['start', 'center', 'end'] as const

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `align` lines the popover up with the start, the middle or the end of its button along the side it lies on.
// `over` lays it over the button instead of beside it: `edge` from the button's edge, `center` round its middle.
export function PopoverAlignDemo(): ReactNode {
  return (
    <DemoScene className="flex-wrap gap-3">
      {(scene) => (
        <>
          {ALIGNS.map((align) => (
            <GlassPopover key={align}>
              <GlassPopoverTrigger backdrop={scene}>{align}</GlassPopoverTrigger>
              <GlassPopoverContent align={align} className="w-40">
                <GlassPopoverTitle>Align: {align}</GlassPopoverTitle>
                <GlassPopoverDescription>Lined up with the {align} of the button.</GlassPopoverDescription>
              </GlassPopoverContent>
            </GlassPopover>
          ))}
          <GlassPopover>
            <GlassPopoverTrigger backdrop={scene}>over</GlassPopoverTrigger>
            <GlassPopoverContent over="edge" className="w-40">
              <GlassPopoverTitle>Over the button</GlassPopoverTitle>
              <GlassPopoverDescription>It starts at the button's edge.</GlassPopoverDescription>
            </GlassPopoverContent>
          </GlassPopover>
        </>
      )}
    </DemoScene>
  )
}
