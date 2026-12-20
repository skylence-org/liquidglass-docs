import '@skylence-ai/liquidglass-react/glass.css'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `selection="single"` makes the items a radio group: one is picked, and the arrow keys pick as they move.
export function ButtonGroupSingleDemo(): ReactNode {
  const [align, setAlign] = useState('left')
  return (
    <DemoScene>
      {() => (
        <>
          <GlassButtonGroup
            material="tinted"
            selection="single"
            defaultValue={['left']}
            onValueChange={(value) => {
              setAlign(value[0] ?? 'none')
            }}
            aria-label="Alignment"
          >
            <GlassButtonGroupItem value="left" reveal="Left">
              <HugeiconsIcon icon={TextAlignLeftIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem value="center" reveal="Center">
              <HugeiconsIcon icon={TextAlignCenterIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem value="right" reveal="Right">
              <HugeiconsIcon icon={TextAlignRightIcon} />
            </GlassButtonGroupItem>
          </GlassButtonGroup>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Aligned {align}
          </p>
        </>
      )}
    </DemoScene>
  )
}
