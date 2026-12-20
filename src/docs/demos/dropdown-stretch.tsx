import '@skylence-ai/liquidglass-react/glass.css'
import { ChevronDownIcon, CopyIcon, Delete02Icon, PencilIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Without `over`: the list swells out of the whole button, a neck stretches between them and snaps, and the
// actions arrive one by one. Close it and the same motion plays backwards.
export function DropdownStretchDemo(): ReactNode {
  return (
    <DemoScene className="min-h-[30rem]">
      {(scene) => (
        <GlassDropdownMenu>
          <GlassDropdownMenuTrigger backdrop={scene} className="h-12 px-6 text-[15px]">
            Actions
            <HugeiconsIcon icon={ChevronDownIcon} className="opacity-60" />
          </GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent aria-label="Actions">
            <GlassDropdownMenuItem>
              <HugeiconsIcon icon={PencilIcon} />
              Rename
            </GlassDropdownMenuItem>
            <GlassDropdownMenuItem>
              <HugeiconsIcon icon={CopyIcon} />
              Duplicate
            </GlassDropdownMenuItem>
            <GlassDropdownMenuItem>
              <HugeiconsIcon icon={Share08Icon} />
              Share
            </GlassDropdownMenuItem>
            <GlassDropdownMenuSeparator />
            <GlassDropdownMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassDropdownMenuItem>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      )}
    </DemoScene>
  )
}
