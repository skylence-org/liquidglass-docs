import { ACCORDION_DEMOS } from './accordion-demos.ts'
import { COUNTER_DEMOS } from './counter-demos.ts'
import { TOAST_DEMOS } from './toast-demos.ts'

/** The Counter, Accordion and Toast pages' live examples, gathered so demos.ts stays under its import limit. */
export const DISPLAY_DEMOS = { ...COUNTER_DEMOS, ...ACCORDION_DEMOS, ...TOAST_DEMOS }
