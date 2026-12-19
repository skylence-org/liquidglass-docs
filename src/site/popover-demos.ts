import type { ReactNode } from 'react'

import { PopoverAlignDemo } from '../docs/demos/popover-align.tsx'
import { PopoverBasicDemo } from '../docs/demos/popover-basic.tsx'
import { PopoverControlledDemo } from '../docs/demos/popover-controlled.tsx'
import { PopoverFormDemo } from '../docs/demos/popover-form.tsx'
import { PopoverPlacementDemo } from '../docs/demos/popover-placement.tsx'

/** The Popover page's live examples, by the file they are in. */
export const POPOVER_DEMOS = {
  'popover-basic': PopoverBasicDemo,
  'popover-placement': PopoverPlacementDemo,
  'popover-controlled': PopoverControlledDemo,
  'popover-form': PopoverFormDemo,
  'popover-align': PopoverAlignDemo,
} satisfies Record<string, () => ReactNode>
