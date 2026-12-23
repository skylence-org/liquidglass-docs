// The Button Group page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { BUTTON_GROUP_ITEM_PROPS, BUTTON_GROUP_PROPS } from './button-group-api.ts'

/** The Button Group page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ButtonGroupDemoId =
  | 'button-group-actions'
  | 'button-group-single'
  | 'button-group-multiple'
  | 'button-group-vertical'
  | 'button-group-nested'

export const BUTTON_GROUP_PAGE: DocPage = {
  slug: 'button-group',
  group: 'glass',
  title: 'Button Group',
  description: 'Buttons that sit together on one strip of glass, like a toolbar.',
  blocks: [
    {
      type: 'p',
      text: '`GlassButtonGroup` joins buttons that belong together: the actions on a message, the alignment of a text. The items can also be a choice, of one or of several. To switch between the parts of a page take [Tabs](tabs).',
    },
    {
      type: 'p',
      text: 'The glass is tinted unless you ask for `clear`: white, or the background colour you give the group. So it needs no `backdrop`. Without WebGL2, `glass.css` draws the same strip.',
    },
    { type: 'h', text: 'Message actions' },
    { type: 'demo', demo: 'button-group-actions', quick: true },
    {
      type: 'p',
      text: 'An icon alone makes people guess. With `reveal` its word comes in under the mouse or the focus, and a screen reader has a name for it.',
    },
    { type: 'h', text: 'Pick one' },
    { type: 'demo', demo: 'button-group-single' },
    {
      type: 'p',
      text: 'One item is always picked once there is a first: a press on the picked one changes nothing. `value` is a list here too, of one.',
    },
    { type: 'h', text: 'Pick several' },
    { type: 'demo', demo: 'button-group-multiple' },
    { type: 'p', text: 'Each item goes on and off by itself, so none at all is a possible answer.' },
    { type: 'h', text: 'Stacked' },
    { type: 'demo', demo: 'button-group-vertical' },
    {
      type: 'p',
      text: 'The lines between the items are `GlassButtonGroupSeparator`. They turn with the group, and so do the arrow keys.',
    },
    { type: 'h', text: 'Groups of groups' },
    { type: 'demo', demo: 'button-group-nested' },
    {
      type: 'p',
      text: 'The outer group has no glass of its own: it keeps the strips apart, and makes one toolbar of them for the keyboard.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassButtonGroup', selector: 'div[lgGlassButtonGroup]', rows: BUTTON_GROUP_PROPS },
    {
      type: 'props',
      of: 'GlassButtonGroupItem',
      selector: 'button[lgGlassButtonGroupItem]',
      rows: BUTTON_GROUP_ITEM_PROPS,
    },
    {
      type: 'p',
      text: 'Between the items you can put a `GlassButtonGroupSeparator`, a line, and a `GlassButtonGroupText`, words that are no button.',
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'The group is a `toolbar`, and a `radiogroup` when one item is picked. Give it an `aria-label`.',
        'It is one stop for Tab. The arrow keys, Home and End move between the items; in a choice of one they also pick.',
        'An item that is `disabled` is skipped. When the whole group is, the arrow keys still reach the items, so that a screen reader can read them.',
      ],
    },
  ],
}
