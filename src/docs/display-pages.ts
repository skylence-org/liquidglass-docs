// The Counter, Accordion and Toast pages, gathered so content.ts stays under its import limit.

import { ACCORDION_PAGE, type AccordionDemoId } from './accordion-page.ts'
import { COUNTER_PAGE, type CounterDemoId } from './counter-page.ts'
import { TOAST_PAGE, type ToastDemoId } from './toast-page.ts'

export type DisplayDemoId = CounterDemoId | AccordionDemoId | ToastDemoId

export const DISPLAY_PAGES = [COUNTER_PAGE, ACCORDION_PAGE, TOAST_PAGE]
