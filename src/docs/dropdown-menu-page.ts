// The Dropdown Menu page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { DROPDOWN_CONTENT_PROPS, MENU_PROPS } from './menu-api.ts'

/** The Dropdown Menu page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DropdownMenuDemoId =
  | 'dropdown-basic'
  | 'dropdown-stretch'
  | 'dropdown-choices'
  | 'dropdown-submenu'
  | 'dropdown-keyboard'
  | 'dropdown-aschild'

export const DROPDOWN_MENU_PAGE: DocPage = {
  slug: 'dropdown-menu',
  group: 'glass',
  title: 'Dropdown Menu',
  description: 'A menu of actions that drops down from a glass button.',
  blocks: [
    {
      type: 'p',
      text: '`GlassDropdownMenu` is a [Menu](menu) that stands under the middle of its button, 12 px clear of it, or unfolds out of the button itself. Take it for a button with a word on it, such as Options, and the Menu for a small icon button at the end of a row.',
    },
    {
      type: 'p',
      text: 'The `backdrop` on the trigger is for the glass of the button. The menu frosts the page by itself with `glass.css`, and takes a `backdrop` of its own if you want it drawn as real glass.',
    },
    { type: 'h', text: 'Items' },
    { type: 'demo', demo: 'dropdown-basic', quick: true },
    {
      type: 'p',
      text: '`over` is set to `center` here: the button turns into the menu and back. An action that destroys something is `destructive`, and stands last with a line above it.',
    },
    { type: 'h', text: 'Stretch' },
    { type: 'demo', demo: 'dropdown-stretch' },
    {
      type: 'p',
      text: 'Without `over` the button stays in view, so take this when its label matters while the menu is open.',
    },
    { type: 'h', text: 'Checkboxes and radios' },
    { type: 'demo', demo: 'dropdown-choices' },
    {
      type: 'p',
      text: 'These items come from the Menu and keep its names: `GlassMenuCheckboxItem`, `GlassMenuRadioGroup` and `GlassMenuRadioItem`.',
    },
    { type: 'h', text: 'Submenu' },
    { type: 'demo', demo: 'dropdown-submenu' },
    {
      type: 'p',
      text: 'The submenu opens when the mouse rests on its row for a moment, so that passing over it opens nothing.',
    },
    { type: 'h', text: 'Keyboard' },
    { type: 'demo', demo: 'dropdown-keyboard' },
    {
      type: 'p',
      text: 'Press Arrow down on the button to open the menu on its first item, or Arrow up for the last one.',
    },
    { type: 'h', text: 'Your own trigger' },
    { type: 'demo', demo: 'dropdown-aschild' },
    {
      type: 'p',
      text: 'The trigger is an item of a [Button group](button-group) here. It keeps its own look and place in the group, and gets what makes it open the menu.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassDropdownMenu', selector: '[lgGlassDropdownMenu]', rows: MENU_PROPS },
    {
      type: 'props',
      of: 'GlassDropdownMenuContent',
      selector: 'div[lgGlassDropdownMenuContent]',
      rows: DROPDOWN_CONTENT_PROPS,
    },
    {
      type: 'p',
      text: '`GlassDropdownMenuTrigger`, `GlassDropdownMenuItem` and `GlassDropdownMenuSeparator` are the parts of the [Menu](menu) under another name. Its page has their props, and all its other parts work in here too.',
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a `menu` with the button as its name, unless you give the content an `aria-label`.',
        'The arrow keys, Home and End move between the items, and typing a word finds one. Enter or Space chooses.',
        'Escape closes the menu and puts the focus back on the button. Tab leaves the menu and closes it.',
      ],
    },
  ],
}
