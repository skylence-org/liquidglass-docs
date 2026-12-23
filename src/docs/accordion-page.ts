// The Accordion page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { ACCORDION_ITEM_PROPS, ACCORDION_PROPS } from './accordion-api.ts'

/** The Accordion page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type AccordionDemoId =
  | 'accordion-single'
  | 'accordion-multiple'
  | 'accordion-controlled'
  | 'accordion-disabled'
  | 'accordion-variants'

export const ACCORDION_PAGE: DocPage = {
  slug: 'accordion',
  group: 'glass',
  title: 'Accordion',
  description: 'Sections of glass that open and close.',
  blocks: [
    {
      type: 'p',
      text: '`GlassAccordion` puts a few sections under each other and shows the text of the ones that are open: questions and answers, the details of an order. It suits text that most readers skip. What everyone needs should simply be on the page, and for parts of one page that take turns there are [Tabs](tabs).',
    },
    {
      type: 'p',
      text: 'Give it a `backdrop`, the picture it lies on. Without one, or without WebGL2, `glass.css` gives the items a tint and a frost.',
    },
    { type: 'h', text: 'One open at a time' },
    { type: 'demo', demo: 'accordion-single', quick: true },
    {
      type: 'p',
      text: 'A pill turns into its card, so its own button is out of reach while it is open. Put a `GlassAccordionClose` beside the list, as here. It and the two arrows show only while a card is open.',
    },
    { type: 'h', text: 'More than one open' },
    { type: 'demo', demo: 'accordion-multiple' },
    {
      type: 'p',
      text: 'Take `multiple` where people compare two answers. The close button closes all the cards at once.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'accordion-controlled' },
    {
      type: 'p',
      text: 'The accordion asks and you decide: an item that you leave out of `value` does not open. The arrows, the keys and the presses all ask in the same way.',
    },
    { type: 'h', text: 'Disabled item' },
    { type: 'demo', demo: 'accordion-disabled' },
    {
      type: 'p',
      text: 'Here `collapsible` is off as well, so one card is always open: it goes only when another one comes.',
    },
    { type: 'h', text: 'Tiles' },
    { type: 'demo', demo: 'accordion-variants' },
    {
      type: 'p',
      text: 'A tile keeps its question in view while it is open, and a press on it closes it again. So tiles need no close button, and no list around the items. Take them for longer questions.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassAccordion', selector: 'div[lgGlassAccordion]', rows: ACCORDION_PROPS },
    { type: 'props', of: 'GlassAccordionItem', selector: 'div[lgGlassAccordionItem]', rows: ACCORDION_ITEM_PROPS },
    {
      type: 'p',
      text: 'An item holds a `GlassAccordionTrigger` and a `GlassAccordionContent`. Pills stand in a `GlassAccordionList`. `GlassAccordionPrevious`, `GlassAccordionNext` and `GlassAccordionClose` are glass buttons with an icon of their own, and take what a [Button](button) takes except its size and its icon.',
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'Each trigger is a `<button>` in an `<h3>`, so a screen reader finds the sections among the headings and says whether they are open.',
        'The arrow keys, Home and End move between the triggers. Escape turns an open card back into its pill.',
        'The three glass buttons have an English name. Give each an `aria-label` in the language of your page.',
        'Under reduced motion the items open and close at once.',
      ],
    },
  ],
}
