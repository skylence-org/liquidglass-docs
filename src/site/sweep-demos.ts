import type { ReactNode } from 'react'

import { SweepBasicDemo } from '../docs/demos/sweep-basic.tsx'
import { SweepNavigateDemo } from '../docs/demos/sweep-navigate.tsx'
import { SweepOptionsDemo } from '../docs/demos/sweep-options.tsx'
import { SweepThemeDemo } from '../docs/demos/sweep-theme.tsx'
import { SweepWorkDemo } from '../docs/demos/sweep-work.tsx'

/** The Sweep page's live examples, by the file they are in. */
export const SWEEP_DEMOS = {
  'sweep-basic': SweepBasicDemo,
  'sweep-theme': SweepThemeDemo,
  'sweep-navigate': SweepNavigateDemo,
  'sweep-work': SweepWorkDemo,
  'sweep-options': SweepOptionsDemo,
} satisfies Record<string, () => ReactNode>
