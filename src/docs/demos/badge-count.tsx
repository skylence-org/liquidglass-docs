import '@skylence-ai/liquidglass-react/glass.css'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassBadge, GlassButton } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A `count` shows the number, and "99+" over `max` (99 by default). `hideZero` hides the badge at 0, and
// `announce` makes it a live region, so a screen reader hears the count change. `aria-label` names it.
export function BadgeCountDemo(): ReactNode {
  const [unread, setUnread] = useState(3)
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <div className="relative">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-foreground">
              <HugeiconsIcon icon={Notification01Icon} />
            </div>
            <GlassBadge
              count={unread}
              hideZero
              announce
              aria-label={`${unread} unread messages`}
              color="#ef4444"
              className="absolute -top-1 -right-2"
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setUnread(unread + 1)
              }}
            >
              One more
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setUnread(unread + 50)
              }}
            >
              Fifty more
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setUnread(0)
              }}
            >
              Read all
            </GlassButton>
          </div>
        </>
      )}
    </DemoScene>
  )
}
