import type { ReactNode } from 'react'

import type { DemoId } from '../docs/content.ts'
import { ACCORDION_DEMOS } from './accordion-demos.ts'
import { BUTTON_DEMOS } from './button-demos.ts'
import { CARD_DEMOS } from './card-demos.ts'
import { CHECKBOX_DEMOS } from './checkbox-demos.ts'
import { COUNTER_DEMOS } from './counter-demos.ts'
import { SLIDER_DEMOS } from './slider-demos.ts'
import { SWEEP_DEMOS } from './sweep-demos.ts'
import { SWITCH_DEMOS } from './switch-demos.ts'

/** Each live example, by the file it is in. */
export const DEMOS: Record<DemoId, () => ReactNode> = {
  ...BUTTON_DEMOS,
  ...CARD_DEMOS,
  ...SWITCH_DEMOS,
  ...SLIDER_DEMOS,
  ...CHECKBOX_DEMOS,
  ...SWEEP_DEMOS,
  ...COUNTER_DEMOS,
  ...ACCORDION_DEMOS,
}
