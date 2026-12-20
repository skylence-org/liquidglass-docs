import type { ReactNode } from 'react'

import { DropdownAsChildDemo } from '../docs/demos/dropdown-aschild.tsx'
import { DropdownBasicDemo } from '../docs/demos/dropdown-basic.tsx'
import { DropdownChoicesDemo } from '../docs/demos/dropdown-choices.tsx'
import { DropdownKeyboardDemo } from '../docs/demos/dropdown-keyboard.tsx'
import { DropdownStretchDemo } from '../docs/demos/dropdown-stretch.tsx'
import { DropdownSubmenuDemo } from '../docs/demos/dropdown-submenu.tsx'

/** The Dropdown Menu page's live examples, by the file they are in. */
export const DROPDOWN_DEMOS = {
  'dropdown-basic': DropdownBasicDemo,
  'dropdown-stretch': DropdownStretchDemo,
  'dropdown-choices': DropdownChoicesDemo,
  'dropdown-submenu': DropdownSubmenuDemo,
  'dropdown-keyboard': DropdownKeyboardDemo,
  'dropdown-aschild': DropdownAsChildDemo,
} satisfies Record<string, () => ReactNode>
