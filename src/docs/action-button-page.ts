// The Action Button page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Action Button page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ActionButtonDemoId =
  | 'action-button-basic'
  | 'action-button-failure'
  | 'action-button-reset'
  | 'action-button-form'
  | 'action-button-options'

// Only the examples so far; the text and the API table come later.
export const ACTION_BUTTON_PAGE: DocPage = {
  slug: 'action-button',
  group: 'glass',
  title: 'Action Button',
  description: 'A button that runs its action in place and shows how it went: working, done or failed.',
  blocks: [
    { type: 'h', text: 'Press, wait, done' },
    { type: 'demo', demo: 'action-button-basic' },
    { type: 'h', text: 'When it fails' },
    { type: 'demo', demo: 'action-button-failure' },
    { type: 'h', text: 'Back to idle' },
    { type: 'demo', demo: 'action-button-reset' },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'action-button-form' },
    { type: 'h', text: 'Sizes, tint and disabled' },
    { type: 'demo', demo: 'action-button-options' },
  ],
}
