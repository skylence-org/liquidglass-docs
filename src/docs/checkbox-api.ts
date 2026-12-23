// The rows of the Checkbox page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { inputRows, PRESS_ROWS } from './control-api.ts'

export const CHECKBOX_PROPS: PropRow[] = [
  {
    name: 'checked',
    type: 'boolean',
    twoWay: true,
    description: 'Whether it is checked, when you keep the state.',
  },
  {
    name: 'defaultChecked',
    type: 'boolean',
    default: 'false',
    description: 'Whether it starts checked, when the checkbox keeps its own state.',
  },
  {
    name: 'onCheckedChange',
    type: '(checked: boolean) => void',
    description: 'The new state, each time the user toggles it.',
  },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The box is 18, 22 or 28 px wide.' },
  { name: 'shape', type: "'rounded' | 'circle'", default: "'rounded'", description: 'A rounded square or a circle.' },
  {
    name: 'color',
    type: 'string',
    default: "'#3291FF'",
    description: 'The box while checked: a hex, `rgb()` or named colour.',
  },
  {
    name: 'swell',
    type: 'number',
    default: '1.18',
    description: 'How large the glass gets under a press, as a share of its size at rest.',
  },
  ...PRESS_ROWS,
  ...inputRows('the box', '`value`, '),
]
