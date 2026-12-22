// The Button Group page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Button Group page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ButtonGroupDemoId =
  | 'button-group-actions'
  | 'button-group-single'
  | 'button-group-multiple'
  | 'button-group-vertical'
  | 'button-group-nested'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const BUTTON_GROUP_PAGE: DocPage = {
  slug: 'button-group',
  group: 'glass',
  title: 'Button Group',
  description: 'Buttons that sit together on one strip of glass, like a toolbar.',
  blocks: [
    { type: 'h', text: 'Message actions' },
    { type: 'demo', demo: 'button-group-actions', react: true, quick: true },
    { type: 'h', text: 'Pick one' },
    { type: 'demo', demo: 'button-group-single', react: true },
    { type: 'h', text: 'Pick several' },
    { type: 'demo', demo: 'button-group-multiple', react: true },
    { type: 'h', text: 'Stacked' },
    { type: 'demo', demo: 'button-group-vertical', react: true },
    { type: 'h', text: 'Groups of groups' },
    { type: 'demo', demo: 'button-group-nested', react: true },
  ],
}
