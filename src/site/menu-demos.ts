import type { ReactNode } from 'react'

import { MenuActionsDemo } from '../docs/demos/menu-actions.tsx'
import { MenuCheckboxDemo } from '../docs/demos/menu-checkbox.tsx'
import { MenuGroupsDemo } from '../docs/demos/menu-groups.tsx'
import { MenuKeyboardDemo } from '../docs/demos/menu-keyboard.tsx'
import { MenuRadioDemo } from '../docs/demos/menu-radio.tsx'
import { MenuSidesDemo } from '../docs/demos/menu-sides.tsx'

/** The Menu page's live examples, by the file they are in. */
export const MENU_DEMOS = {
  'menu-actions': MenuActionsDemo,
  'menu-sides': MenuSidesDemo,
  'menu-checkbox': MenuCheckboxDemo,
  'menu-radio': MenuRadioDemo,
  'menu-groups': MenuGroupsDemo,
  'menu-keyboard': MenuKeyboardDemo,
} satisfies Record<string, () => ReactNode>
