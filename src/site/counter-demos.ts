import type { ReactNode } from 'react'

import { CounterBasicDemo } from '../docs/demos/counter-basic.tsx'
import { CounterFollowDemo } from '../docs/demos/counter-follow.tsx'
import { CounterFormatDemo } from '../docs/demos/counter-format.tsx'
import { CounterSliderDemo } from '../docs/demos/counter-slider.tsx'
import { CounterStatsDemo } from '../docs/demos/counter-stats.tsx'

/** The Counter page's live examples, by the file they are in. */
export const COUNTER_DEMOS = {
  'counter-basic': CounterBasicDemo,
  'counter-format': CounterFormatDemo,
  'counter-follow': CounterFollowDemo,
  'counter-slider': CounterSliderDemo,
  'counter-stats': CounterStatsDemo,
} satisfies Record<string, () => ReactNode>
