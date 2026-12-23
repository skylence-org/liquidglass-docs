// The Counter page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Counter page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type CounterDemoId = 'counter-basic' | 'counter-format' | 'counter-follow' | 'counter-slider' | 'counter-stats'

// Only the examples so far; the text and the API table come later.
export const COUNTER_PAGE: DocPage = {
  slug: 'counter',
  group: 'glass',
  title: 'Counter',
  description: 'A number whose digits roll to each new value, one drum of 0 to 9 per digit.',
  blocks: [
    { type: 'h', text: 'Count up and down' },
    { type: 'demo', demo: 'counter-basic' },
    { type: 'h', text: 'Format and language' },
    { type: 'demo', demo: 'counter-format' },
    { type: 'h', text: 'Onward or follow' },
    { type: 'demo', demo: 'counter-follow' },
    { type: 'h', text: 'A readout for a slider' },
    { type: 'demo', demo: 'counter-slider' },
    { type: 'h', text: 'Numbers on a card' },
    { type: 'demo', demo: 'counter-stats' },
  ],
}
