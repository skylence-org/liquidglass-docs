// The rows of the Popover page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows, refRow } from './control-api.ts'
import { CHILDREN_ROW, contentRows, openRows, OVER_ROW, TEMPO_ROW } from './popup-api.ts'

export const POPOVER_PROPS: PropRow[] = [...openRows('popover', 'a `GlassPopoverClose`'), TEMPO_ROW, CHILDREN_ROW]

export const POPOVER_CONTENT_PROPS: PropRow[] = [
  ...contentRows("'center'", '8'),
  OVER_ROW,
  ...elementRows('div', 'HTMLDivElement', 'popover', '`id`, `aria-label`'),
]

export const POPOVER_CLOSE_PROPS: PropRow[] = [
  {
    name: 'variant',
    type: "'quiet' | 'solid'",
    default: "'quiet'",
    description: 'Soft, or blue for the main answer.',
  },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    native: true,
    description: 'What it does in a form around it.',
  },
  refRow('button', 'HTMLButtonElement', 'close button', ['react', 'vue', 'solid']),
  {
    name: '…rest',
    type: 'button attributes',
    description: 'Passed to the `<button>`: `disabled`, its class, its events and the rest.',
  },
]
