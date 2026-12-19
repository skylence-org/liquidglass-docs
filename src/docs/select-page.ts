// The Select page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Select page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SelectDemoId = 'select-basic' | 'select-groups' | 'select-controlled' | 'select-disabled' | 'select-form'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const SELECT_PAGE: DocPage = {
  slug: 'select',
  group: 'glass',
  title: 'Select',
  description: 'A select whose list of options opens in glass.',
  blocks: [
    { type: 'h', text: 'Pick an option' },
    {
      type: 'p',
      text: "Click the button, or focus it and use the arrow keys or type a letter. Escape or a press outside closes the list. `bg-stage`, `bg-foreground`, `text-background`, `text-ui` and `text-muted-foreground` are this site's classes for the stage, the buttons and the text.",
    },
    { type: 'demo', demo: 'select-basic', react: true },
    { type: 'h', text: 'Groups' },
    { type: 'p', text: 'Options in named groups.' },
    { type: 'demo', demo: 'select-groups', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'p', text: 'The page owns the value, so the buttons and the list change the same state.' },
    { type: 'demo', demo: 'select-controlled', react: true },
    { type: 'h', text: 'Disabled' },
    { type: 'p', text: 'One disabled option, and a select that is disabled whole.' },
    { type: 'demo', demo: 'select-disabled', react: true },
    { type: 'h', text: 'In a form' },
    {
      type: 'p',
      text: "The value goes into the form under the select's name, and `required` is checked before it submits.",
    },
    { type: 'demo', demo: 'select-form', react: true },
  ],
}
