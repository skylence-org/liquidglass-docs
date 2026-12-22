// The Accordion page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Accordion page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type AccordionDemoId =
  | 'accordion-single'
  | 'accordion-multiple'
  | 'accordion-controlled'
  | 'accordion-disabled'
  | 'accordion-variants'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const ACCORDION_PAGE: DocPage = {
  slug: 'accordion',
  group: 'glass',
  title: 'Accordion',
  description: 'Sections of glass that open and close.',
  blocks: [
    { type: 'h', text: 'One open at a time' },
    { type: 'demo', demo: 'accordion-single', react: true, quick: true },
    { type: 'h', text: 'More than one open' },
    { type: 'demo', demo: 'accordion-multiple', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'accordion-controlled', react: true },
    { type: 'h', text: 'Disabled item' },
    { type: 'demo', demo: 'accordion-disabled', react: true },
    { type: 'h', text: 'Tiles' },
    { type: 'demo', demo: 'accordion-variants', react: true },
  ],
}
