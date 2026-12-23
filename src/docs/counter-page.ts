// The Counter page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { COUNTER_PROPS } from './counter-api.ts'

/** The Counter page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type CounterDemoId = 'counter-basic' | 'counter-format' | 'counter-follow' | 'counter-slider' | 'counter-stats'

export const COUNTER_PAGE: DocPage = {
  slug: 'counter',
  group: 'glass',
  title: 'Counter',
  description: 'A number whose digits roll to each new value, one drum of 0 to 9 per digit.',
  blocks: [
    {
      type: 'p',
      text: '`GlassCounter` shows a number that changes while someone looks at it: a total in a basket, a price, the reading of a control. A number that never changes is better as plain text. The [Slider](slider) has a counter of its own, with `showValue`.',
    },
    {
      type: 'p',
      text: 'It is text and not glass: it needs no `backdrop`, looks the same without WebGL2, and takes its font, size and colour from your class.',
    },
    { type: 'h', text: 'Count up and down' },
    { type: 'demo', demo: 'counter-basic' },
    {
      type: 'p',
      text: 'Only the digits that change turn. The number is in the markup that the server sends, so it can be read before any script has run.',
    },
    { type: 'h', text: 'Format and language' },
    { type: 'demo', demo: 'counter-format' },
    {
      type: 'p',
      text: "Without `locales` the number is written in the reader's language, which a server does not know. On a page that is rendered there, pass `locales`, so that the server and the browser write the same text.",
    },
    { type: 'h', text: 'Onward or follow' },
    { type: 'demo', demo: 'counter-follow' },
    {
      type: 'p',
      text: 'Onward suits a number that counts, such as orders or visitors. A reading that goes up and down, such as a volume or a temperature, is easier to follow when the drums turn the same way: that is `follow`.',
    },
    { type: 'h', text: 'A readout for a slider' },
    { type: 'demo', demo: 'counter-slider' },
    {
      type: 'p',
      text: 'The value here is a fraction from 0 to 1. The percent sign and the factor of 100 come from `format`.',
    },
    { type: 'h', text: 'Numbers on a card' },
    { type: 'demo', demo: 'counter-stats' },
    {
      type: 'p',
      text: 'The currency and the separators are part of the counter too, so you need no text of your own around the number.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassCounter', selector: 'span[lgGlassCounter]', rows: COUNTER_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'A screen reader reads the whole number as one text. The drums are hidden from it.',
        'A new number is not read out by itself. Where it should be, put the counter in an element with `role="status"`.',
        'Under reduced motion the new number is there at once, without rolling.',
      ],
    },
  ],
}
