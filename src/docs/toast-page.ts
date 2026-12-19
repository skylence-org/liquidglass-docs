// The Toast page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Toast page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ToastDemoId = 'toast-kinds' | 'toast-action' | 'toast-stack' | 'toast-position' | 'toast-root'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const TOAST_PAGE: DocPage = {
  slug: 'toast',
  group: 'glass',
  title: 'Toast',
  description: 'Short glass notices that stack at the edge of the screen.',
  blocks: [
    { type: 'h', text: 'Kinds' },
    { type: 'demo', demo: 'toast-kinds', react: true },
    { type: 'h', text: 'Action and dismiss' },
    { type: 'demo', demo: 'toast-action', react: true },
    { type: 'h', text: 'A stack of toasts' },
    { type: 'demo', demo: 'toast-stack', react: true },
    { type: 'h', text: 'Position' },
    { type: 'demo', demo: 'toast-position', react: true },
    { type: 'h', text: 'One toaster for the app' },
    { type: 'demo', demo: 'toast-root', react: true },
  ],
}
