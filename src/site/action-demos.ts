import { DROPDOWN_DEMOS } from './dropdown-demos.ts'
import { MENU_DEMOS } from './menu-demos.ts'
import { POPOVER_DEMOS } from './popover-demos.ts'
import { SELECT_DEMOS } from './select-demos.ts'
import { SLIDE_DEMOS } from './slide-demos.ts'

/** The live examples of the pages in action-pages.ts, gathered so display-demos.ts stays under its import limit. */
export const ACTION_DEMOS = {
  ...SLIDE_DEMOS,
  ...SELECT_DEMOS,
  ...DROPDOWN_DEMOS,
  ...POPOVER_DEMOS,
  ...MENU_DEMOS,
}
