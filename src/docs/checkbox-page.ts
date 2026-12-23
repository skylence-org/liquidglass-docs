// The Checkbox page, kept apart from the page list.

import { CHECKBOX_PROPS } from './checkbox-api.ts'
import type { DocPage } from './content.ts'

/** The Checkbox page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type CheckboxDemoId = 'checkbox-basic' | 'checkbox-controlled' | 'checkbox-disabled' | 'checkbox-options'

export const CHECKBOX_PAGE: DocPage = {
  slug: 'checkbox',
  group: 'glass',
  title: 'Checkbox',
  description: 'A checkbox under a cap of clear glass, for a choice that is saved later.',
  blocks: [
    {
      type: 'p',
      text: '`GlassCheckbox` is for a choice that is saved later, with a form, and for any number of choices in a list. For a setting that takes effect at once, take a [Switch](switch). For one of a few options, take [Tabs](tabs).',
    },
    {
      type: 'p',
      text: 'It needs no `backdrop`: the glass lies over the box, which the checkbox draws itself. Where there is no WebGL2, and for a user who asks for less transparency, more contrast or forced colours, `glass.css` draws a plain checkbox of the same size and colour.',
    },
    { type: 'h', text: 'With a label, and a circle' },
    { type: 'demo', demo: 'checkbox-basic' },
    {
      type: 'p',
      text: 'The checkbox has no text of its own. Give it an `id` and point a `<label>` at it: a press on the label then toggles the box, which is far easier to hit than 22 px, and a screen reader reads the label as its name.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'checkbox-controlled' },
    {
      type: 'p',
      text: 'With `checked` the state is yours, and a new state that you do not store is put back. Leave it out and the checkbox keeps its own state, which starts at `defaultChecked`. There is no third, half-checked state.',
    },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'checkbox-disabled' },
    {
      type: 'p',
      text: 'The first row has `disabled` on each box, the second has it once, on the `<fieldset>` around them. A form leaves a disabled checkbox out, also when it is checked.',
    },
    { type: 'h', text: 'Size, shape and colour' },
    { type: 'demo', demo: 'checkbox-options' },
    {
      type: 'p',
      text: '`color` is painted on a canvas, where a CSS variable means nothing: write a hex, `rgb()` or named colour. The check is white, so take a colour it can be seen on.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassCheckbox', selector: 'span[lgGlassCheckbox]', rows: CHECKBOX_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is an `<input type="checkbox">`: Tab moves to it and Space toggles it. A screen reader says its name and whether it is checked.',
        'It submits its `name` and `value` while it is checked, nothing while it is not. With `required` the browser asks for it before the form is sent.',
        'Put a list of them in a `<fieldset>` with a `<legend>`, so that a screen reader says what the list is about.',
        'Under reduced motion the check is there at once.',
      ],
    },
  ],
}
