// The Input page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Input page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type InputDemoId =
  | 'input-basic'
  | 'input-sizes'
  | 'input-slots'
  | 'input-controlled'
  | 'input-disabled'
  | 'input-error'

// Only the examples so far; the text and the API table come later.
export const INPUT_PAGE: DocPage = {
  slug: 'input',
  group: 'glass',
  title: 'Input',
  description: 'A text field in glass that shows its error under it.',
  blocks: [
    { type: 'h', text: 'Basic' },
    { type: 'p', text: 'Press Subscribe with the field empty: it shakes and the message rises in under it.' },
    { type: 'demo', demo: 'input-basic' },
    { type: 'h', text: 'Sizes' },
    { type: 'p', text: 'Three sizes, each with its label.' },
    { type: 'demo', demo: 'input-sizes' },
    { type: 'h', text: 'Slots and a clear button' },
    { type: 'p', text: 'Text or an icon before and after the field; the cross empties it.' },
    { type: 'demo', demo: 'input-slots' },
    { type: 'h', text: 'Controlled' },
    { type: 'p', text: 'The page owns the text, so the field and the buttons change the same state.' },
    { type: 'demo', demo: 'input-controlled' },
    { type: 'h', text: 'Disabled' },
    { type: 'p', text: 'A disabled fieldset disables the fields in it; the button outside it still works.' },
    { type: 'demo', demo: 'input-disabled' },
    { type: 'h', text: 'An error under the field' },
    { type: 'p', text: 'Submit with the field empty, then with text that is not an email.' },
    { type: 'demo', demo: 'input-error' },
  ],
}
