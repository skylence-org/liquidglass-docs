// The component pages after the Switch, Slider, Checkbox and Sweep ones, gathered so content.ts stays under its import limit.

import { ACCORDION_PAGE, type AccordionDemoId } from './accordion-page.ts'
import { ACTION_BUTTON_PAGE, type ActionButtonDemoId } from './action-button-page.ts'
import { ACTION_PAGES, type ActionDemoId } from './action-pages.ts'
import { BADGE_PAGE, type BadgeDemoId } from './badge-page.ts'
import { BUTTON_GROUP_PAGE, type ButtonGroupDemoId } from './button-group-page.ts'
import { COUNTER_PAGE, type CounterDemoId } from './counter-page.ts'
import { CONTROL_PAGES, type ControlDemoId } from './control-pages.ts'
import { DIALOG_PAGE, type DialogDemoId } from './dialog-page.ts'
import { SEARCH_PAGE, type SearchDemoId } from './search-page.ts'
import { TOAST_PAGE, type ToastDemoId } from './toast-page.ts'

export type DisplayDemoId =
  | CounterDemoId
  | AccordionDemoId
  | ToastDemoId
  | ActionButtonDemoId
  | ButtonGroupDemoId
  | DialogDemoId
  | BadgeDemoId
  | SearchDemoId
  | ControlDemoId
  | ActionDemoId

export const DISPLAY_PAGES = [
  COUNTER_PAGE,
  ACCORDION_PAGE,
  TOAST_PAGE,
  ACTION_BUTTON_PAGE,
  BUTTON_GROUP_PAGE,
  DIALOG_PAGE,
  BADGE_PAGE,
  SEARCH_PAGE,
  ...CONTROL_PAGES,
  ...ACTION_PAGES,
]
