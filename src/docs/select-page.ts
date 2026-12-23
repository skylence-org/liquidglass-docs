// The Select page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { SELECT_GROUP, SELECT_OPTION, SELECT_PROPS } from './select-api.ts'

/** The Select page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SelectDemoId =
  | 'select-basic'
  | 'select-groups'
  | 'select-search'
  | 'select-controlled'
  | 'select-disabled'
  | 'select-form'

export const SELECT_PAGE: DocPage = {
  slug: 'select',
  group: 'glass',
  title: 'Select',
  description: 'A select whose list of options opens in glass.',
  blocks: [
    {
      type: 'p',
      text: '`GlassSelect` picks one value from a list that is closed until it is needed: a country, a delivery time. For two to five options that may all be in view take [Tabs](tabs) or a [Button group](button-group), and for actions a [Menu](menu).',
    },
    {
      type: 'p',
      text: 'There is a native `<select>` underneath, so labels, forms and `required` work as you know them. Give it a `backdrop` for the glass of the button and the list. Without one, or without WebGL2, `glass.css` draws both.',
    },
    { type: 'h', text: 'Basic' },
    { type: 'demo', demo: 'select-basic', quick: true },
    {
      type: 'p',
      text: 'An option that cannot be picked now can stay in the list with the reason in its label. People then know that it exists.',
    },
    { type: 'h', text: 'Groups' },
    { type: 'demo', demo: 'select-groups' },
    {
      type: 'p',
      text: 'A group is an entry in `options` with a list of its own. If your options come as one flat list, give each a `group` instead, as in the next example.',
    },
    { type: 'h', text: 'A long list, with a search field' },
    { type: 'demo', demo: 'select-search' },
    {
      type: 'p',
      text: 'Try `belgium`, which finds the whole group, or `orleans`, which finds the city without its accent. `empty` and `status` put the words of the search in the language of your page.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'select-controlled' },
    {
      type: 'p',
      text: 'A value that you do not take over is not picked: the button goes on showing the one you have.',
    },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'select-disabled' },
    { type: 'p', text: 'A disabled select sends nothing with its form, as with any native field.' },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'select-form' },
    {
      type: 'p',
      text: 'An option with an empty string as its value counts as nothing picked, so `required` stops the form there.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassSelect', selector: 'div[lgGlassSelect]', rows: SELECT_PROPS },
    { type: 'p', text: 'One of the `options`:' },
    { type: 'items', of: 'GlassSelectOption', rows: SELECT_OPTION },
    { type: 'p', text: 'Or a group of them:' },
    { type: 'items', of: 'GlassSelectGroup', rows: SELECT_GROUP },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'The button is a `combobox` with the `label` as its name, and the list a `listbox`. The groups are read with their headings.',
        'The arrow keys, Enter and Space open the list on the option picked. In it the arrow keys, Home and End move, typing a word finds an option, and Enter or Space picks it.',
        'Typing on the closed button picks the option it finds, without opening the list.',
        'With `search` the focus stays in the field while the arrow keys move over the options, and `status` is read out as the list gets shorter.',
        'Escape closes the list and changes nothing.',
      ],
    },
  ],
}
