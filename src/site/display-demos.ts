import { ACCORDION_DEMOS } from './accordion-demos.ts'
import { ACTION_BUTTON_DEMOS } from './action-button-demos.ts'
import { ACTION_DEMOS } from './action-demos.ts'
import { BADGE_DEMOS } from './badge-demos.ts'
import { BUTTON_GROUP_DEMOS } from './button-group-demos.ts'
import { COUNTER_DEMOS } from './counter-demos.ts'
import { CONTROL_DEMOS } from './control-demos.ts'
import { DIALOG_DEMOS } from './dialog-demos.ts'
import { SEARCH_DEMOS } from './search-demos.ts'
import { TOAST_DEMOS } from './toast-demos.ts'

/** The live examples of the pages in display-pages.ts, gathered so demos.ts stays under its import limit. */
export const DISPLAY_DEMOS = {
  ...COUNTER_DEMOS,
  ...ACCORDION_DEMOS,
  ...TOAST_DEMOS,
  ...ACTION_BUTTON_DEMOS,
  ...BUTTON_GROUP_DEMOS,
  ...DIALOG_DEMOS,
  ...BADGE_DEMOS,
  ...SEARCH_DEMOS,
  ...CONTROL_DEMOS,
  ...ACTION_DEMOS,
}
