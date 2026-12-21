// The Slider page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Slider page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SliderDemoId = 'slider-basic' | 'slider-range' | 'slider-controlled' | 'slider-disabled' | 'slider-form'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const SLIDER_PAGE: DocPage = {
  slug: 'slider',
  group: 'glass',
  title: 'Slider',
  description: 'A range slider with a glass thumb.',
  blocks: [
    { type: 'h', text: 'A label, a value and icons' },
    { type: 'demo', demo: 'slider-basic', react: true },
    { type: 'h', text: 'Min, max and step' },
    { type: 'demo', demo: 'slider-range', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'slider-controlled', react: true },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'slider-disabled', react: true },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'slider-form', react: true },
  ],
}
