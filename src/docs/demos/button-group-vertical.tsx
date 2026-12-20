import '@skylence-ai/liquidglass-react/glass.css'
import { LocateFixedIcon, MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `orientation="vertical"` stacks the items, and the separators turn with them: a zoom control.
export function ButtonGroupVerticalDemo(): ReactNode {
  const [zoom, setZoom] = useState(3)
  return (
    <DemoScene>
      {() => (
        <>
          <GlassButtonGroup material="tinted" aria-label="Map" orientation="vertical" size="lg">
            <GlassButtonGroupItem
              aria-label="Zoom in"
              disabled={zoom === 5}
              onClick={() => {
                setZoom(zoom + 1)
              }}
              className="px-0"
            >
              <HugeiconsIcon icon={PlusSignIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              aria-label="Zoom out"
              disabled={zoom === 1}
              onClick={() => {
                setZoom(zoom - 1)
              }}
              className="px-0"
            >
              <HugeiconsIcon icon={MinusSignIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem aria-label="My location" className="px-0">
              <HugeiconsIcon icon={LocateFixedIcon} />
            </GlassButtonGroupItem>
          </GlassButtonGroup>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Zoom {zoom}
          </p>
        </>
      )}
    </DemoScene>
  )
}
