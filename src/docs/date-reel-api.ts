// The rows of the Date Reel page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

export const DATE_REEL_PROPS: PropRow[] = [
  {
    name: 'mode',
    type: "'datetime' | 'date' | 'time'",
    default: "'datetime'",
    description: 'Which reels there are.',
  },
  {
    name: 'value',
    type: 'string | null',
    twoWay: true,
    description:
      "The value, when you keep the state, as ISO text: `'2026-12-10T09:00'`, `'2026-12-10'` or `'09:00'`. `null` is no value yet.",
  },
  {
    name: 'defaultValue',
    type: 'string | null',
    description:
      'The value at the start, when the picker keeps its own state. Left out, the reels stand at now and there is no value until one is turned.',
  },
  {
    name: 'onValueChange',
    type: '(value: string) => void',
    description: 'The new value, once a reel has come to rest. From the keyboard it comes at once.',
  },
  {
    name: 'min',
    type: 'string',
    description: 'The earliest value, and the first year on the reel. Left out, that is 100 years back.',
  },
  {
    name: 'max',
    type: 'string',
    description: 'The latest value, and the last year on the reel. Left out, that is 20 years ahead.',
  },
  {
    name: 'minuteStep',
    type: '1 | 5 | 10 | 15 | 30',
    default: '1',
    description: 'The minutes between two entries of the minute reel.',
  },
  {
    name: 'locale',
    type: 'string',
    description: 'The language of the months, and the order of the reels. Left out, the language of the page.',
  },
  { name: 'hourCycle', type: '12 | 24', description: 'The clock. Left out, the one of the language.' },
  {
    name: 'intro',
    type: 'boolean',
    default: 'true',
    description: 'Whether the reels turn in, the first time the picker comes into view.',
  },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Takes the picker out of use.' },
  { name: 'readOnly', type: 'boolean', default: 'false', description: 'The value can be read and not changed.' },
  { name: 'name', type: 'string', description: 'The name the value has in a form.' },
  { name: 'form', type: 'string', description: 'The `id` of the form it belongs to, when that is not around it.' },
  ...elementRows('div', 'HTMLDivElement', 'picker', '`id`, `aria-label`'),
]
