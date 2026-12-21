// The Badge page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Badge page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type BadgeDemoId = 'badge-basic' | 'badge-dot' | 'badge-count' | 'badge-label' | 'badge-flow' | 'badge-card'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const BADGE_PAGE: DocPage = {
  slug: 'badge',
  group: 'glass',
  title: 'Badge',
  description: 'A small glass label for a count or a status.',
  blocks: [
    { type: 'h', text: 'A badge on a card' },
    { type: 'demo', demo: 'badge-basic', react: true },
    { type: 'h', text: 'A dot for a status' },
    { type: 'demo', demo: 'badge-dot', react: true },
    { type: 'h', text: 'A count' },
    { type: 'demo', demo: 'badge-count', react: true },
    { type: 'h', text: 'A label' },
    { type: 'demo', demo: 'badge-label', react: true },
    { type: 'h', text: 'Flowing text' },
    { type: 'demo', demo: 'badge-flow', react: true },
    { type: 'h', text: 'Colours on a card' },
    { type: 'demo', demo: 'badge-card', react: true },
  ],
}
