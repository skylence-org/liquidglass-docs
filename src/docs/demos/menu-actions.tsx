import '@skylence-ai/liquidglass-react/glass.css'
import {
  Delete02Icon,
  Download01Icon,
  FolderInputIcon,
  HeartIcon,
  MoreHorizontalIcon,
  Share08Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Press the three dots: the round button's own glass is thrown down, swells into the menu and the dots go. Press
// outside, pick an item or press Escape and it runs the same way back into the button. `GlassMenuSub` holds a row
// and the card it opens beside it, and `destructive` paints an item red.
export function MenuActionsDemo(): ReactNode {
  return (
    <DemoScene className="min-h-[32rem]" rows={9}>
      {(scene) => (
        <GlassMenu>
          <GlassMenuTrigger backdrop={scene} size="lg" aria-label="More" className="w-12 px-0">
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </GlassMenuTrigger>
          <GlassMenuContent aria-label="More" align="center">
            <GlassMenuItem>
              <HugeiconsIcon icon={HeartIcon} />
              Save to library
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Share08Icon} />
              Share
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Download01Icon} />
              Download
            </GlassMenuItem>
            <GlassMenuSub>
              <GlassMenuSubTrigger>
                <HugeiconsIcon icon={FolderInputIcon} />
                Move to
              </GlassMenuSubTrigger>
              <GlassMenuSubContent aria-label="Move to">
                <GlassMenuItem>Favourites</GlassMenuItem>
                <GlassMenuItem>Archive</GlassMenuItem>
                <GlassMenuItem>New folder…</GlassMenuItem>
              </GlassMenuSubContent>
            </GlassMenuSub>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      )}
    </DemoScene>
  )
}
