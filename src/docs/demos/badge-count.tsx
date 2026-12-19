import '@skylence-ai/liquidglass-react/glass.css'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassBadge } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON = 'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background'

// A `count` shows the number, and "99+" over `max` (99 by default). `hideZero` hides the badge at 0, and
// `announce` makes it a live region, so a screen reader hears the count change. `aria-label` names it.
export function BadgeCountDemo(): ReactNode {
  const [unread, setUnread] = useState(3)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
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
        <button
          type="button"
          onClick={() => {
            setUnread(unread + 1)
          }}
          className={BUTTON}
        >
          One more
        </button>
        <button
          type="button"
          onClick={() => {
            setUnread(unread + 50)
          }}
          className={BUTTON}
        >
          Fifty more
        </button>
        <button
          type="button"
          onClick={() => {
            setUnread(0)
          }}
          className={BUTTON}
        >
          Read all
        </button>
      </div>
    </div>
  )
}
