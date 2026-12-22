// The Search page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Search page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SearchDemoId = 'search-basic' | 'search-async' | 'search-empty' | 'search-controlled' | 'search-form'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const SEARCH_PAGE: DocPage = {
  slug: 'search',
  group: 'glass',
  title: 'Search',
  description: 'A search field and its results, in glass.',
  blocks: [
    { type: 'h', text: 'Results as you type' },
    { type: 'demo', demo: 'search-basic', react: true, quick: true },
    { type: 'h', text: 'Results that take a while' },
    { type: 'demo', demo: 'search-async', react: true },
    { type: 'h', text: 'Nothing found' },
    { type: 'demo', demo: 'search-empty', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'search-controlled', react: true },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'search-form', react: true },
  ],
}
