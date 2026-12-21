import type { ReactNode } from 'react'

import { BadgeBasicDemo } from '../docs/demos/badge-basic.tsx'
import { BadgeCardDemo } from '../docs/demos/badge-card.tsx'
import { BadgeCountDemo } from '../docs/demos/badge-count.tsx'
import { BadgeDotDemo } from '../docs/demos/badge-dot.tsx'
import { BadgeFlowDemo } from '../docs/demos/badge-flow.tsx'
import { BadgeLabelDemo } from '../docs/demos/badge-label.tsx'

/** The Badge page's live examples, by the file they are in. */
export const BADGE_DEMOS = {
  'badge-basic': BadgeBasicDemo,
  'badge-dot': BadgeDotDemo,
  'badge-count': BadgeCountDemo,
  'badge-label': BadgeLabelDemo,
  'badge-flow': BadgeFlowDemo,
  'badge-card': BadgeCardDemo,
} satisfies Record<string, () => ReactNode>
