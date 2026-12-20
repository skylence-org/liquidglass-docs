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
// Open it: the button itself unfolds into the menu, which settles around it (`over="center"`). Close it and the
// menu folds back into the button. An item runs its `onSelect` and closes the menu; `destructive` paints one red.
export function DropdownBasicDemo(): ReactNode {
  return (
    <DemoScene className="min-h-[30rem]">
      {(scene) => (
        <GlassDropdownMenu over="center">
          <GlassDropdownMenuTrigger backdrop={scene} className="h-12 px-6 text-[15px]">
            Options
            <HugeiconsIcon icon={ChevronDownIcon} className="opacity-60" />
          </GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent aria-label="Options">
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
