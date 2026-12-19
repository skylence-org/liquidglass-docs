// The Checkbox page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Checkbox page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type CheckboxDemoId =
  | 'checkbox-basic'
  | 'checkbox-label'
  | 'checkbox-controlled'
  | 'checkbox-disabled'
  | 'checkbox-options'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const CHECKBOX_PAGE: DocPage = {
  slug: 'checkbox',
  group: 'glass',
  title: 'Checkbox',
  description: 'A checkbox in glass.',
  blocks: [
    { type: 'h', text: 'Unchecked and checked' },
    { type: 'demo', demo: 'checkbox-basic', react: true },
    { type: 'h', text: 'With a label' },
    { type: 'demo', demo: 'checkbox-label', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'checkbox-controlled', react: true },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'checkbox-disabled', react: true },
    { type: 'h', text: 'Size, shape and colour' },
    { type: 'demo', demo: 'checkbox-options', react: true },
  ],
}
