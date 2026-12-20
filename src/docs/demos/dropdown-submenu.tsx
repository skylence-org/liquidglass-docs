import '@skylence-ai/liquidglass-react/glass.css'
import { FolderInputIcon, PrinterIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A `GlassMenuSub` holds a row and the card it opens beside it. The pointer resting on the row, a click on it, or
// ArrowRight opens the card on its first item; ArrowLeft or Escape closes just the card.
export function DropdownSubmenuDemo(): ReactNode {
  const [chosen, setChosen] = useState('nothing yet')
  const pick = (name: string) => (): void => {
    setChosen(name)
  }
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassDropdownMenu>
            <GlassDropdownMenuTrigger backdrop={scene}>File</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent aria-label="File">
              <GlassDropdownMenuItem onSelect={pick('New')}>
                <HugeiconsIcon icon={FolderInputIcon} />
                New
              </GlassDropdownMenuItem>
              <GlassMenuSub>
                <GlassMenuSubTrigger>
                  <HugeiconsIcon icon={Share08Icon} />
                  Share
                </GlassMenuSubTrigger>
                <GlassMenuSubContent aria-label="Share">
                  <GlassDropdownMenuItem onSelect={pick('Share by email')}>Email</GlassDropdownMenuItem>
                  <GlassDropdownMenuItem onSelect={pick('Share by link')}>Link</GlassDropdownMenuItem>
                  <GlassDropdownMenuItem onSelect={pick('Share by message')}>Message</GlassDropdownMenuItem>
                </GlassMenuSubContent>
              </GlassMenuSub>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem onSelect={pick('Print')}>
                <HugeiconsIcon icon={PrinterIcon} />
                Print
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Chose: {chosen}
          </p>
        </>
      )}
    </DemoScene>
  )
}
