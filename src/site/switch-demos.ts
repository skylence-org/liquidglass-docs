import type { ReactNode } from 'react'

import { SwitchBasicDemo } from '../docs/demos/switch-basic.tsx'
import { SwitchControlledDemo } from '../docs/demos/switch-controlled.tsx'
import { SwitchDisabledDemo } from '../docs/demos/switch-disabled.tsx'
import { SwitchFormDemo } from '../docs/demos/switch-form.tsx'
import { SwitchOptionsDemo } from '../docs/demos/switch-options.tsx'

/** The Switch page's live examples, by the file they are in. */
export const SWITCH_DEMOS = {
  'switch-basic': SwitchBasicDemo,
  'switch-controlled': SwitchControlledDemo,
  'switch-disabled': SwitchDisabledDemo,
  'switch-form': SwitchFormDemo,
  'switch-options': SwitchOptionsDemo,
} satisfies Record<string, () => ReactNode>
