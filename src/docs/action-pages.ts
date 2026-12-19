// The Slide to Confirm, Select, Dropdown Menu, Popover and Menu pages, gathered so display-pages.ts stays under its import limit.

import { SELECT_PAGE, type SelectDemoId } from './select-page.ts'
import { SLIDE_TO_CONFIRM_PAGE, type SlideToConfirmDemoId } from './slide-to-confirm-page.ts'

export type ActionDemoId = SlideToConfirmDemoId | SelectDemoId

export const ACTION_PAGES = [SLIDE_TO_CONFIRM_PAGE, SELECT_PAGE]
