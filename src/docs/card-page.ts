// The blocks of the Card page, kept apart from the page itself.

import type { Block, DocPage } from './content.ts'
import { CARD_PROPS } from './card-api.ts'
import { CARD_USAGE } from './samples.ts'

const h = (text: string): Block => ({ type: 'h', text })
const p = (text: string): Block => ({ type: 'p', text })

export const CARD_BLOCKS: Block[] = [
  p(
    '`GlassCard` is a `<div>` made of glass, for content to sit on. Over a backdrop you pass in, and where WebGL2 is available, its face frosts and tints what lies behind it so the text stays readable, and its rim pulls that picture in towards the centre. It stays still under the pointer, as a card holds content: a press only lights it where it lands.',
  ),
  { type: 'demo', demo: 'card-basic' },
  h('Usage'),
  { type: 'code', title: 'widget.tsx', code: CARD_USAGE, port: 'widget' },
  p(
    "Import `glass.css` once. It holds the card's look before the glass draws, and wherever it cannot: corners of 28 px unless you give your own, a tint, a frost and a soft drop shadow. Size and padding are yours, from classes. Your class, `role`, `aria-label` and every other attribute go to the `<div>`.",
  ),
  h('Backdrop'),
  p(
    'The glass draws only what you pass as `backdrop`: an image or a canvas under it, or a ref to one, read when the card mounts. Page content between the backdrop and the card does not show through. A card on a flat colour has nothing to bend, so give it something to sit over: a photo, a wallpaper, a scene. With no backdrop, or no WebGL2, the card keeps its CSS look.',
  ),
  p(
    'The glass draws when something changes and rests otherwise, so a still backdrop needs nothing more, also when a CSS transition or animation moves the card. Pass `live` when the canvas keeps changing: the card then reads it again on every frame, for as long as it is on screen.',
  ),
  h('Look'),
  p(
    'The rim pulls what is behind the card towards its centre, fading fast, close to the edge, so type and colour stretch along it. The face then frosts the bent picture (`blur`, 3 px) and covers it with a tint (`tint`): white at 0.85 on a light page, a dark grey at 0.62 on a dark one. Light glass draws no line at its edge; dark glass carries a white hairline along its rim. There is no colour split and no light, only a soft drop shadow.',
  ),
  p(
    'Once the glass draws, the card sets `data-glass-tone` to `light` or `dark`, and its text turns dark or white with it. For a coloured card, use `material="tinted"` with a background class: it is made of that colour and draws no backdrop. The glass takes the card\'s corners, so a `rounded-*` class changes them.',
  ),
  h('Examples'),
  { type: 'demo', demo: 'card-widgets', title: 'Widgets over a wallpaper' },
  p(
    'A home screen of widgets: an activity ring, the battery of three devices and a track that is playing. The wallpaper is five bands of colour and three flat discs, painted on one canvas that is the backdrop of every card, and the rims bend it. Nothing moves behind these cards, so none of them is `live`. The cards are plain `<div>`s inside, so anything fits on them: a ring, bars, text.',
  ),
  h('API reference'),
  { type: 'props', of: 'GlassCard', selector: 'div[lgGlassCard]', rows: CARD_PROPS },
  h('In your framework'),
  p('The props are the same in every package; a framework only spells some of them its own way.'),
  {
    type: 'list',
    items: [
      '**Vue**: the content is the default slot, `class` goes to the `<div>`, and `backdrop` takes a template ref.',
      '**Svelte**: the content is the children, `class` is the class, and `backdrop` is the element, so hold it in a `$state` set with `bind:this`.',
      "**Solid**: the props are React's, but the class is `class` and a ref is a `let` variable given to `ref`. `backdrop` is the element or a function that returns it.",
      '**Angular**: the card is the `lgGlassCard` attribute on a real `<div>`, with the content inside it. `backdrop` takes a template reference and a boolean is bound with brackets (`[live]="true"`); the bare attribute `live` works too.',
    ],
  },
  h('Accessibility'),
  {
    type: 'list',
    items: [
      'A plain `<div>`: when the card stands for one thing, name it with `role="group"` and an `aria-label`.',
      'The glass canvas is `aria-hidden`; only your content is read.',
      'Content that moves behind the card should respect reduced motion, as the rows in the first example do: they stand still.',
      'Text on clear glass follows the tone the glass ends up with (`data-glass-tone`), so it reads over light and dark backdrops.',
    ],
  },
]

export const CARD_PAGE: DocPage = {
  slug: 'card',
  group: 'glass',
  title: 'Card',
  description: 'A frosted glass panel that holds content and keeps it readable over anything.',
  blocks: CARD_BLOCKS,
}
