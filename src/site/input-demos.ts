import type { ReactNode } from 'react'

import { InputBasicDemo } from '../docs/demos/input-basic.tsx'
import { InputControlledDemo } from '../docs/demos/input-controlled.tsx'
import { InputDisabledDemo } from '../docs/demos/input-disabled.tsx'
import { InputErrorDemo } from '../docs/demos/input-error.tsx'
import { InputSizesDemo } from '../docs/demos/input-sizes.tsx'
import { InputSlotsDemo } from '../docs/demos/input-slots.tsx'

/** The Input page's live examples, by the file they are in. */
export const INPUT_DEMOS = {
  'input-basic': InputBasicDemo,
  'input-sizes': InputSizesDemo,
  'input-slots': InputSlotsDemo,
  'input-controlled': InputControlledDemo,
  'input-disabled': InputDisabledDemo,
  'input-error': InputErrorDemo,
} satisfies Record<string, () => ReactNode>
