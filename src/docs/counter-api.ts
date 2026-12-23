// The rows of the Counter page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

export const COUNTER_PROPS: PropRow[] = [
  { name: 'value', type: 'number', description: 'The number shown. Its digits roll to each new one. Required.' },
  {
    name: 'follow',
    type: 'boolean',
    default: 'false',
    description: 'Turn the drums the way the value went, up or down. Without it they always turn onward.',
  },
  {
    name: 'locales',
    type: 'Intl.LocalesArgument',
    description: "The language the number is written in, as `Intl.NumberFormat` takes it. Left out, the reader's.",
  },
  {
    name: 'format',
    type: 'Intl.NumberFormatOptions',
    description: 'How the number is written: a currency, a percent, a unit, how many decimals.',
  },
  ...elementRows('span', 'HTMLSpanElement', 'number', '`id`, `title`'),
]
