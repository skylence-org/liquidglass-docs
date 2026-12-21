import type { ReactNode } from 'react'

import { TabsBasicDemo } from '../docs/demos/tabs-basic.tsx'
import { TabsControlledDemo } from '../docs/demos/tabs-controlled.tsx'
import { TabsDisabledDemo } from '../docs/demos/tabs-disabled.tsx'
import { TabsDistanceDemo } from '../docs/demos/tabs-distance.tsx'
import { TabsPanelsDemo } from '../docs/demos/tabs-panels.tsx'
import { TabsVerticalDemo } from '../docs/demos/tabs-vertical.tsx'

/** The Tabs page's live examples, by the file they are in. */
export const TABS_DEMOS = {
  'tabs-distance': TabsDistanceDemo,
  'tabs-basic': TabsBasicDemo,
  'tabs-controlled': TabsControlledDemo,
  'tabs-disabled': TabsDisabledDemo,
  'tabs-vertical': TabsVerticalDemo,
  'tabs-panels': TabsPanelsDemo,
} satisfies Record<string, () => ReactNode>
