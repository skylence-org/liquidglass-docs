// The Menu page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Menu page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type MenuDemoId = 'menu-actions' | 'menu-checkbox' | 'menu-radio' | 'menu-groups' | 'menu-keyboard'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const MENU_PAGE: DocPage = {
  slug: 'menu',
  group: 'glass',
  title: 'Menu',
  description: 'A menu of actions and choices on a glass surface.',
  blocks: [
    { type: 'h', text: 'Actions' },
    {
      type: 'p',
      text: "Click the button to open the menu; an item, Escape or a press outside closes it. `bg-stage`, `text-ui` and `text-muted-foreground` are this site's classes for the stage and its text.",
    },
    { type: 'demo', demo: 'menu-actions', react: true },
    { type: 'h', text: 'Checkboxes' },
    { type: 'p', text: 'Items that flip on and off and keep the menu open.' },
    { type: 'demo', demo: 'menu-checkbox', react: true },
    { type: 'h', text: 'Radios' },
    { type: 'p', text: 'One chosen value in a named group.' },
    { type: 'demo', demo: 'menu-radio', react: true },
    { type: 'h', text: 'Groups and separators' },
    { type: 'p', text: 'Labelled runs of items with a line between them.' },
    { type: 'demo', demo: 'menu-groups', react: true },
    { type: 'h', text: 'Keyboard' },
    {
      type: 'p',
      text: 'Focus the button and press ArrowDown or ArrowUp to open on the first or last item. The arrows, Home and End move, a typed letter jumps, Enter or Space chooses.',
    },
    { type: 'demo', demo: 'menu-keyboard', react: true },
  ],
}
