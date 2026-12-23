// The Slider page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { SLIDER_PROPS } from './slider-api.ts'

/** The Slider page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SliderDemoId = 'slider-basic' | 'slider-range' | 'slider-controlled' | 'slider-disabled' | 'slider-form'

export const SLIDER_PAGE: DocPage = {
  slug: 'slider',
  group: 'glass',
  title: 'Slider',
  description: 'A range slider whose thumb turns into a clear lens while you hold it.',
  blocks: [
    {
      type: 'p',
      text: '`GlassSlider` picks a number from a range, where trying it out matters more than the exact figure: volume, brightness, a price limit. When the user knows the number, let them type it in an [Input](input). To confirm one action with a slide, take [Slide to confirm](slide-to-confirm).',
    },
    {
      type: 'p',
      text: 'It needs no `backdrop`: the thumb bends the track, which the slider draws itself. Where there is no WebGL2, and for a user who asks for less transparency, more contrast or forced colours, `glass.css` draws a plain slider of the same size and colour.',
    },
    { type: 'h', text: 'A label, a value and icons' },
    { type: 'demo', demo: 'slider-basic' },
    {
      type: 'p',
      text: 'Here the label, the number and the icons are your own markup around the slider, tied to it by `id`. For a label and a number without icons, the `label` and `showValue` props do the same, as in the next example. The digits are a [Counter](counter).',
    },
    { type: 'h', text: 'Min, max and step' },
    { type: 'demo', demo: 'slider-range' },
    {
      type: 'p',
      text: 'The steps are counted from `min` and not from 0: with a `min` of 1 and a `step` of 2 the values are 1, 3, 5.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'slider-controlled' },
    {
      type: 'p',
      text: 'With `value` the state is yours, and a value that you do not store is put back. `onValueChange` runs at every move of a drag, so wait a moment before you send the value to a server. Leave `value` out and the slider keeps its own state, which starts at `defaultValue`.',
    },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'slider-disabled' },
    { type: 'p', text: 'A disabled slider takes no focus, and a form leaves its value out.' },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'slider-form' },
    {
      type: 'p',
      text: 'With a `name` the value goes along with the form, as text. A slider always has a value, so it is never empty.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassSlider', selector: 'div[lgGlassSlider]', rows: SLIDER_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is an `<input type="range">`: the arrow keys move it one step, Page Up and Page Down a larger one, Home and End to the ends.',
        'A screen reader says its name and its value. The number above the track is hidden from it, so the value is not read twice.',
        'Give it a name: `label`, a `<label>` of your own or `aria-label`. Where the bare number says too little, add `aria-valuetext`, such as "40 percent".',
        'Under reduced motion the thumb follows without springs, and the digits change at once.',
      ],
    },
  ],
}
