// The Input page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { INPUT_ERROR_PROPS, INPUT_PROPS } from './input-api.ts'

/** The Input page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type InputDemoId =
  | 'input-basic'
  | 'input-sizes'
  | 'input-slots'
  | 'input-controlled'
  | 'input-disabled'
  | 'input-error'

export const INPUT_PAGE: DocPage = {
  slug: 'input',
  group: 'glass',
  title: 'Input',
  description: 'A text field in glass that shows its error under it.',
  blocks: [
    {
      type: 'p',
      text: '`GlassInput` takes one line of text: a name, an email address, a password. For a field that lists results as you type, take [Search](search). For one of a fixed set of answers, take [Select](select).',
    },
    {
      type: 'p',
      text: 'Give it a `backdrop`, the image or canvas it lies on, and the field is glass that bends it. Without a backdrop, or without WebGL2, `glass.css` draws a frosted pill with a thin edge.',
    },
    { type: 'h', text: 'Basic' },
    { type: 'demo', demo: 'input-basic' },
    {
      type: 'p',
      text: 'It is a real `<input>`: its `type`, `name` and `required` are the ones you know, and the browser checks the value. Press Subscribe while the field is empty: it shakes, and the message comes up under it.',
    },
    { type: 'h', text: 'Sizes' },
    { type: 'demo', demo: 'input-sizes' },
    {
      type: 'p',
      text: 'The three sizes are as high as the [Button](button) of the same name, so the two line up in a row. The field is 18rem wide until a class of yours says otherwise.',
    },
    { type: 'h', text: 'Slots and a clear button' },
    { type: 'demo', demo: 'input-slots' },
    {
      type: 'p',
      text: 'A press on the icon or the text beside the field puts the cursor in it. The cross is there only while the field has text.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'input-controlled' },
    {
      type: 'p',
      text: 'The cross tells your state in the same way as typing does, so one handler is enough for both.',
    },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'input-disabled' },
    {
      type: 'p',
      text: 'Here a `<fieldset>` disables the two fields in it at once; `disabled` on one field does the same for that one. A disabled field takes no focus, and a form leaves it out.',
    },
    { type: 'h', text: 'An error under the field' },
    { type: 'demo', demo: 'input-error' },
    {
      type: 'p',
      text: '`GlassInputError` goes right after its field, in the same parent. With `match` it is the message for one problem, so a field can have several. The pill takes no room: leave some under the field, or make it when the pill tells you that it comes.',
    },
    {
      type: 'p',
      text: 'For an error that only your server knows, set `match` to true and put `aria-invalid` on the field when the answer is in.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassInput', selector: 'div[lgGlassInput]', rows: INPUT_PROPS },
    { type: 'props', of: 'GlassInputError', selector: 'div[lgGlassInputError]', rows: INPUT_ERROR_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'Give the field a `<label>`, or an `aria-label`. A placeholder is no name: it is gone as soon as there is text.',
        'The error message is the description of the field for as long as the value is wrong, also after the pill has gone.',
        'The cross is a button with the name you give in `clearLabel`. While the field is empty, Tab skips it.',
        'Under reduced motion the field does not shake.',
      ],
    },
  ],
}
