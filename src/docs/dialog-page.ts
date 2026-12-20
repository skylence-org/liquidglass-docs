// The Dialog page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Dialog page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DialogDemoId =
  | 'dialog-modal'
  | 'dialog-alert'
  | 'dialog-nonmodal'
  | 'dialog-controlled'
  | 'dialog-form'
  | 'dialog-scroll'
  | 'dialog-trash'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const DIALOG_PAGE: DocPage = {
  slug: 'dialog',
  group: 'glass',
  title: 'Dialog',
  description: 'A modal glass pane, alerts included.',
  blocks: [
    { type: 'h', text: 'Modal' },
    { type: 'demo', demo: 'dialog-modal', react: true },
    { type: 'h', text: 'Alert' },
    { type: 'demo', demo: 'dialog-alert', react: true },
    { type: 'h', text: 'Empty the trash?' },
    { type: 'demo', demo: 'dialog-trash', react: true },
    { type: 'h', text: 'Inline' },
    { type: 'demo', demo: 'dialog-nonmodal', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'dialog-controlled', react: true },
    { type: 'h', text: 'A form in a dialog' },
    { type: 'demo', demo: 'dialog-form', react: true },
    { type: 'h', text: 'Long content' },
    { type: 'demo', demo: 'dialog-scroll', react: true },
  ],
}
