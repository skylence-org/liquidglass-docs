// The Switch page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { SWITCH_PROPS } from './switch-api.ts'

/** The Switch page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SwitchDemoId = 'switch-basic' | 'switch-controlled' | 'switch-disabled' | 'switch-form' | 'switch-options'

export const SWITCH_PAGE: DocPage = {
  slug: 'switch',
  group: 'glass',
  title: 'Switch',
  description: 'An on and off switch with a glass knob, for a setting that takes effect at once.',
  blocks: [
    {
      type: 'p',
      text: '`GlassSwitch` turns one setting on or off, and the change takes effect at once: Wi-Fi, notifications, dark mode. For a choice that waits for a Save button, or for several choices in a list, take a [Checkbox](checkbox). For one of a few options, take [Tabs](tabs).',
    },
    {
      type: 'p',
      text: 'It needs no `backdrop`: the knob bends the track, which the switch draws itself. Where there is no WebGL2, and for a user who asks for less transparency, more contrast or forced colours, `glass.css` draws a plain switch of the same size and colour.',
    },
    { type: 'demo', demo: 'switch-basic', title: 'A label and a description' },
    {
      type: 'p',
      text: 'The switch has no text of its own. Give it an `id` and point a `<label>` at it: a press on the label then toggles the switch, and a screen reader reads the label as its name. Without a label on the page, pass `aria-label`.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'switch-controlled' },
    {
      type: 'p',
      text: 'With `checked` the state is yours. A new state that you do not store is put back, so this is also the way to refuse a change. Leave `checked` out and the switch keeps its own state, which starts at `defaultChecked`.',
    },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'switch-disabled' },
    {
      type: 'p',
      text: 'A disabled switch takes no focus, and a form leaves it out, also when it is on. A switch in a disabled `<fieldset>` is disabled too.',
    },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'switch-form' },
    {
      type: 'p',
      text: 'It submits as a checkbox does: its `name` and `value` while it is on, nothing at all while it is off. Without a `value` the browser sends `on`.',
    },
    { type: 'h', text: 'Size and colour' },
    { type: 'demo', demo: 'switch-options' },
    {
      type: 'p',
      text: '`color` is painted on a canvas, where a CSS variable means nothing: write a hex, `rgb()` or named colour.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassSwitch', selector: 'span[lgGlassSwitch]', rows: SWITCH_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is an `<input type="checkbox" role="switch">`: Tab moves to it and Space toggles it. A screen reader says its name, that it is a switch, and whether it is on.',
        'The glass canvas is `aria-hidden`, and the knob can also be dragged or flicked across.',
        'Under reduced motion the knob is at its new place at once.',
      ],
    },
  ],
}
