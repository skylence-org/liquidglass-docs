// The Slide to Confirm, Select, Dropdown Menu, Popover and Menu pages, gathered so display-pages.ts stays under its import limit.

import { DROPDOWN_MENU_PAGE, type DropdownMenuDemoId } from './dropdown-menu-page.ts'
import { MENU_PAGE, type MenuDemoId } from './menu-page.ts'
import { POPOVER_PAGE, type PopoverDemoId } from './popover-page.ts'
import { SELECT_PAGE, type SelectDemoId } from './select-page.ts'
import { SLIDE_TO_CONFIRM_PAGE, type SlideToConfirmDemoId } from './slide-to-confirm-page.ts'

export type ActionDemoId = SlideToConfirmDemoId | SelectDemoId | DropdownMenuDemoId | PopoverDemoId | MenuDemoId

export const ACTION_PAGES = [SLIDE_TO_CONFIRM_PAGE, SELECT_PAGE, DROPDOWN_MENU_PAGE, POPOVER_PAGE, MENU_PAGE]
