// The Menu page, kept apart from the page list.

import type { DocPage } from './content.ts'
import {
  MENU_CHECKBOX_PROPS,
  MENU_CONTENT_PROPS,
  MENU_ITEM_PROPS,
  MENU_PROPS,
  MENU_RADIO_GROUP_PROPS,
  MENU_RADIO_ITEM_PROPS,
} from './menu-api.ts'
import { TRIGGER_PROPS } from './popup-api.ts'

/** The Menu page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type MenuDemoId =
  | 'menu-actions'
  | 'menu-sides'
  | 'menu-checkbox'
  | 'menu-radio'
  | 'menu-groups'
  | 'menu-keyboard'

export const MENU_PAGE: DocPage = {
  slug: 'menu',
  group: 'glass',
  title: 'Menu',
  description: 'A menu of actions and choices on a glass surface.',
  blocks: [
    {
      type: 'p',
      text: '`GlassMenu` keeps actions and settings behind one button, such as the three dots at the end of a row. The [Dropdown menu](dropdown-menu) has the same parts and stands under the middle of its button. To pick a value for a form take a [Select](select); for text or fields take a [Popover](popover).',
    },
    {
      type: 'p',
      text: 'The `backdrop` on the trigger is for the glass of the button. The menu frosts the page by itself with `glass.css`, and takes a `backdrop` of its own if you want it drawn as real glass.',
    },
    { type: 'h', text: 'Actions' },
    { type: 'demo', demo: 'menu-actions', quick: true },
    {
      type: 'p',
      text: 'The button has no text here, so its `aria-label` is all a screen reader has to go by. The same goes for the menu and the submenu.',
    },
    { type: 'h', text: 'Sides' },
    { type: 'demo', demo: 'menu-sides' },
    { type: 'p', text: 'The side is a wish. Where the page has no room for it, the menu opens on the other side.' },
    { type: 'h', text: 'Checkboxes' },
    { type: 'demo', demo: 'menu-checkbox' },
    {
      type: 'p',
      text: 'A press leaves the menu open, so that several can be set in one go. Put `data-close-on-select` on an item that should close it.',
    },
    { type: 'h', text: 'Radios' },
    { type: 'demo', demo: 'menu-radio' },
    {
      type: 'p',
      text: 'Like the checkboxes, a radio item leaves the menu open, so the new choice can be seen before it goes.',
    },
    { type: 'h', text: 'Groups and separators' },
    { type: 'demo', demo: 'menu-groups' },
    { type: 'p', text: '`GlassMenuShortcut` only shows the keys. Listening to them on the page is up to you.' },
    { type: 'h', text: 'Keyboard' },
    { type: 'demo', demo: 'menu-keyboard' },
    {
      type: 'p',
      text: 'Press Arrow down on the button to open the menu on its first item, or Arrow up for the last one. The line under it shows the reason that you are told as it closes.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassMenu', selector: '[lgGlassMenu]', rows: MENU_PROPS },
    {
      type: 'props',
      of: 'GlassMenuTrigger',
      selector: '[lgGlassMenuTrigger]',
      rows: TRIGGER_PROPS,
      like: 'GlassButton',
    },
    { type: 'props', of: 'GlassMenuContent', selector: 'div[lgGlassMenuContent]', rows: MENU_CONTENT_PROPS },
    { type: 'props', of: 'GlassMenuItem', selector: 'button[lgGlassMenuItem]', rows: MENU_ITEM_PROPS },
    {
      type: 'props',
      of: 'GlassMenuCheckboxItem',
      selector: 'button[lgGlassMenuCheckboxItem]',
      rows: MENU_CHECKBOX_PROPS,
    },
    { type: 'props', of: 'GlassMenuRadioGroup', selector: 'div[lgGlassMenuRadioGroup]', rows: MENU_RADIO_GROUP_PROPS },
    { type: 'props', of: 'GlassMenuRadioItem', selector: 'button[lgGlassMenuRadioItem]', rows: MENU_RADIO_ITEM_PROPS },
    {
      type: 'p',
      text: 'The other parts have no props of their own: `GlassMenuGroup` with a `GlassMenuLabel` as its name, `GlassMenuSeparator`, `GlassMenuShortcut`, and `GlassMenuSub` with a `GlassMenuSubTrigger` and a `GlassMenuSubContent`. The sub trigger can be `disabled`.',
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a `menu` with the button as its name, unless you give the content an `aria-label`. Its items say whether they are checked.',
        'The arrow keys, Home and End move between the items, and typing a word finds one. Enter or Space chooses.',
        'The arrow to the right opens a submenu and the arrow to the left closes it; in a page that reads from right to left it is the other way round.',
        'Escape closes the menu and puts the focus back on the button. Tab leaves the menu and closes it.',
      ],
    },
  ],
}
