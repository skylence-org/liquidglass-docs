import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A radio group holds one chosen value (`value` and `onValueChange`, or `defaultValue`). Choosing keeps the menu
// open; `GlassMenuLabel` names the group.
export function MenuRadioDemo(): ReactNode {
  const [align, setAlign] = useState('left')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassMenu>
            <GlassMenuTrigger backdrop={scene}>Align</GlassMenuTrigger>
            <GlassMenuContent aria-label="Align">
              <GlassMenuLabel>Text align</GlassMenuLabel>
              <GlassMenuRadioGroup value={align} onValueChange={setAlign}>
                <GlassMenuRadioItem value="left">Left</GlassMenuRadioItem>
                <GlassMenuRadioItem value="center">Center</GlassMenuRadioItem>
                <GlassMenuRadioItem value="right">Right</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassMenuContent>
          </GlassMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Aligned: {align}
          </p>
        </>
      )}
    </DemoScene>
  )
}
