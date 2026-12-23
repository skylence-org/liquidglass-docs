// The Search page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { SEARCH_ITEM, SEARCH_LAYER, SEARCH_PROPS } from './search-api.ts'

/** The Search page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SearchDemoId =
  | 'search-basic'
  | 'search-async'
  | 'search-empty'
  | 'search-status'
  | 'search-controlled'
  | 'search-form'

export const SEARCH_PAGE: DocPage = {
  slug: 'search',
  group: 'glass',
  title: 'Search',
  description: 'A search field and its results, in glass.',
  blocks: [
    {
      type: 'p',
      text: '`GlassSearch` finds one thing among many and does something with it: it opens a file, a person, a page. What it looks in comes in layers, and the results are listed under the text. For one of a short list take a [Select](select), for text without results an [Input](input).',
    },
    {
      type: 'p',
      text: 'Give it a `backdrop`: an image, a canvas, or a CSS selector such as `body`. Without one, or without WebGL2, the field is a frosted bar that opens in the same way.',
    },
    { type: 'h', text: 'Results as you type' },
    { type: 'demo', demo: 'search-basic', quick: true },
    {
      type: 'p',
      text: 'Click the field and wait: its layers come out as droplets, and a press on one narrows the search to that layer. Make the list of layers once, outside the component: the field searches again for every new list.',
    },
    { type: 'h', text: 'Results that take a while' },
    { type: 'demo', demo: 'search-async' },
    {
      type: 'p',
      text: 'Pass the `signal` on to `fetch`, and the request stops as soon as the text changes. An answer that comes late is never listed. One that fails lists nothing, so tell the user about it yourself.',
    },
    { type: 'h', text: 'Nothing found' },
    { type: 'demo', demo: 'search-empty' },
    { type: 'p', text: 'Type `attic`. A way out helps more here than the bare news that there is nothing.' },
    { type: 'h', text: 'In your own language' },
    { type: 'demo', demo: 'search-status' },
    {
      type: 'p',
      text: '`empty` is what the eye sees, `status` what a screen reader says while the list changes. Both are in English until you give your own. `status` gets the number of results, so it can say one thing for one and another for more; it is called for 0 as well.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'search-controlled' },
    { type: 'p', text: 'The text and the layer are apart: you can keep one of them and leave the other to the field.' },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'search-form' },
    {
      type: 'p',
      text: 'Enter on a highlighted result chooses it. With nothing highlighted, type `billing` to see it, Enter submits the form with the text under its `name`.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassSearch', selector: 'div[lgGlassSearch]', rows: SEARCH_PROPS },
    { type: 'p', text: 'One of the `layers`. It has `items`, or `search`, or both:' },
    { type: 'items', of: 'GlassSearchLayer', rows: SEARCH_LAYER },
    { type: 'p', text: 'One result, in `items` or from `search`:' },
    { type: 'items', of: 'GlassSearchItem', rows: SEARCH_ITEM },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a combobox, and `label` is its name. The focus stays in the text while the arrow keys move through the results.',
        'Enter chooses the highlighted result. Tab, or the right arrow at the end of the text, completes the word.',
        'Escape empties the field, and once it is empty it leaves the layer. Backspace in an empty field leaves the layer too.',
        'After each change a screen reader hears how many results there are, in the words of `status`.',
      ],
    },
  ],
}
