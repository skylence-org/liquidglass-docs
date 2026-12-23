// The rows of the Switch page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { inputRows, PRESS_ROWS } from './control-api.ts'

export const SWITCH_PROPS: PropRow[] = [
  {
    name: 'checked',
    type: 'boolean',
    twoWay: true,
    description: 'Whether it is on, when you keep the state.',
  },
  {
    name: 'defaultChecked',
    type: 'boolean',
    default: 'false',
    description: 'Whether it starts on, when the switch keeps its own state.',
  },
  {
    name: 'onCheckedChange',
    type: '(checked: boolean) => void',
    description: 'The new state, each time the user toggles it.',
  },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The track is 22, 28 or 36 px high.' },
  {
    name: 'color',
    type: 'string',
    default: "'#3291FF'",
    description: 'The track while on: a hex, `rgb()` or named colour.',
  },
  {
    name: 'lensScale',
    type: 'number',
    default: '1.55',
    description: 'How large the knob gets while it is pressed or moving, as a share of its size at rest.',
  },
  {
    name: 'refraction',
    type: 'number',
    default: '26',
    description: 'How far the edge of the swollen knob bends the track, in 1/60 of the track height.',
  },
  {
    name: 'knobBounce',
    type: 'number',
    default: '0.3',
    description: 'How much the knob bounces when it lands, from 0 to 0.9.',
  },
  ...PRESS_ROWS,
  ...inputRows('the track', '`value`, '),
]
