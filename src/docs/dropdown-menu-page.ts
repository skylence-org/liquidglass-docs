// The Dropdown Menu page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Dropdown Menu page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DropdownMenuDemoId =
  | 'dropdown-basic'
  | 'dropdown-stretch'
  | 'dropdown-choices'
  | 'dropdown-submenu'
  | 'dropdown-keyboard'
  | 'dropdown-aschild'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const DROPDOWN_MENU_PAGE: DocPage = {
  slug: 'dropdown-menu',
  group: 'glass',
  title: 'Dropdown Menu',
  description: 'A menu of actions that drops down from a glass button.',
  blocks: [
    { type: 'h', text: 'Items' },
    { type: 'p', text: 'Click the button to open the menu; an item, Escape or a press outside closes it.' },
    { type: 'demo', demo: 'dropdown-basic', react: true, quick: true },
    { type: 'h', text: 'Stretch' },
    { type: 'p', text: 'Without over, the list swells out of the whole button.' },
    { type: 'demo', demo: 'dropdown-stretch', react: true },
    { type: 'h', text: 'Checkboxes and radios' },
    { type: 'p', text: 'Choices that keep the menu open: two on and off, and one of three.' },
    { type: 'demo', demo: 'dropdown-choices', react: true },
    { type: 'h', text: 'Submenu' },
    { type: 'p', text: 'A row that opens a second card beside it.' },
    { type: 'demo', demo: 'dropdown-submenu', react: true },
    { type: 'h', text: 'Keyboard' },
    {
      type: 'p',
      text: 'Focus the button and press ArrowDown or ArrowUp to open on the first or last item. The arrows, Home and End move, a typed letter jumps, Enter or Space chooses.',
    },
    { type: 'demo', demo: 'dropdown-keyboard', react: true },
    { type: 'h', text: 'Your own trigger' },
    { type: 'p', text: 'With asChild the trigger is your own element, here the three dots of a button group.' },
    { type: 'demo', demo: 'dropdown-aschild', react: true },
  ],
}
