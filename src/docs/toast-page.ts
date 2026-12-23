// The Toast page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Toast page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ToastDemoId =
  | 'toast-basic'
  | 'toast-kinds'
  | 'toast-action'
  | 'toast-stack'
  | 'toast-position'
  | 'toast-gather'

// Only the examples so far; the text and the API table come later.
export const TOAST_PAGE: DocPage = {
  slug: 'toast',
  group: 'glass',
  title: 'Toast',
  description: 'Short glass notices that stack at the edge of the screen.',
  blocks: [
    { type: 'h', text: 'Notify' },
    { type: 'demo', demo: 'toast-basic' },
    { type: 'h', text: 'Kinds' },
    { type: 'demo', demo: 'toast-kinds' },
    { type: 'h', text: 'Action and dismiss' },
    { type: 'demo', demo: 'toast-action' },
    { type: 'h', text: 'A stack of toasts' },
    { type: 'demo', demo: 'toast-stack' },
    { type: 'h', text: 'Position' },
    { type: 'demo', demo: 'toast-position' },
    { type: 'h', text: 'The page leans in' },
    { type: 'demo', demo: 'toast-gather' },
  ],
}
