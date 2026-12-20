import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuTrigger,
  GlassMenuCheckboxItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A checkbox item flips and a radio group picks one value; both keep the menu open, so several choices can be
// made in one visit. Here the page owns the state (`checked` and `value`); `defaultChecked` and `defaultValue`
// leave it to the menu.
export function DropdownChoicesDemo(): ReactNode {
  const [grid, setGrid] = useState(true)
  const [rulers, setRulers] = useState(false)
  const [zoom, setZoom] = useState('100')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassDropdownMenu>
            <GlassDropdownMenuTrigger backdrop={scene}>View</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent aria-label="View">
              <GlassMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
                Show grid
              </GlassMenuCheckboxItem>
              <GlassMenuCheckboxItem checked={rulers} onCheckedChange={setRulers}>
                Show rulers
              </GlassMenuCheckboxItem>
              <GlassMenuSeparator />
              <GlassMenuLabel>Zoom</GlassMenuLabel>
              <GlassMenuRadioGroup value={zoom} onValueChange={setZoom}>
                <GlassMenuRadioItem value="50">50%</GlassMenuRadioItem>
                <GlassMenuRadioItem value="100">100%</GlassMenuRadioItem>
                <GlassMenuRadioItem value="200">200%</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Grid {grid ? 'on' : 'off'}, rulers {rulers ? 'on' : 'off'}, zoom {zoom}%
          </p>
        </>
      )}
    </DemoScene>
  )
}
