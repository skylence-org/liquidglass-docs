// The Sweep page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Sweep page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SweepDemoId = 'sweep-basic' | 'sweep-theme' | 'sweep-navigate' | 'sweep-work' | 'sweep-options'

// Only the examples so far; the text and the API table come later.
export const SWEEP_PAGE: DocPage = {
  slug: 'sweep',
  group: 'glass',
  title: 'Sweep',
  description: 'A page turn: a wave of colour that crosses the screen while the page changes behind it.',
  blocks: [
    { type: 'h', text: 'Turn a page' },
    { type: 'demo', demo: 'sweep-basic' },
    { type: 'h', text: 'Switch the theme' },
    { type: 'demo', demo: 'sweep-theme' },
    { type: 'h', text: 'Change the route' },
    { type: 'demo', demo: 'sweep-navigate', only: ['react', 'vue'] },
    { type: 'h', text: 'Wait for the work' },
    { type: 'demo', demo: 'sweep-work' },
    { type: 'h', text: 'Side, look and colour' },
    { type: 'demo', demo: 'sweep-options' },
  ],
}
