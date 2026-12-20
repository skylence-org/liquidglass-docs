import '@skylence-ai/liquidglass-react/glass.css'
import { ArrowDown02Icon, ArrowLeft02Icon, ArrowRight02Icon, ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const SIDES = [
  { side: 'top', label: 'Open above', icon: ArrowUp02Icon, place: 'col-start-2 row-start-1' },
  { side: 'left', label: 'Open to the left', icon: ArrowLeft02Icon, place: 'col-start-1 row-start-2' },
  { side: 'right', label: 'Open to the right', icon: ArrowRight02Icon, place: 'col-start-3 row-start-2' },
  { side: 'bottom', label: 'Open below', icon: ArrowDown02Icon, place: 'col-start-2 row-start-3' },
] as const

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Four buttons, four sides. `side` says where the menu lies and the glass finds its own way there: the edge that
// faces the menu runs ahead, the rest of the outline follows.
export function MenuSidesDemo(): ReactNode {
  return (
    <DemoScene className="min-h-[40rem]" rows={11}>
      {(scene) => (
        <div className="grid grid-cols-3 grid-rows-3 gap-2">
          {SIDES.map(({ side, label, icon, place }) => (
            <div key={side} className={place}>
              <GlassMenu>
                <GlassMenuTrigger backdrop={scene} size="lg" aria-label={label} className="w-12 px-0">
                  <HugeiconsIcon icon={icon} />
                </GlassMenuTrigger>
                <GlassMenuContent aria-label={label} side={side} align="center">
                  <GlassMenuItem>Rename</GlassMenuItem>
                  <GlassMenuItem>Duplicate</GlassMenuItem>
                  <GlassMenuItem>Archive</GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>
            </div>
          ))}
        </div>
      )}
    </DemoScene>
  )
}
