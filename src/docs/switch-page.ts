// The Switch page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Switch page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SwitchDemoId = 'switch-basic' | 'switch-controlled' | 'switch-disabled' | 'switch-form' | 'switch-options'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const SWITCH_PAGE: DocPage = {
  slug: 'switch',
  group: 'glass',
  title: 'Switch',
  description: 'An on and off switch with a glass knob.',
  blocks: [
    { type: 'demo', demo: 'switch-basic', title: 'A label and a description', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'switch-controlled', react: true },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'switch-disabled', react: true },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'switch-form', react: true },
    { type: 'h', text: 'Size and colour' },
    { type: 'demo', demo: 'switch-options', react: true },
  ],
}
