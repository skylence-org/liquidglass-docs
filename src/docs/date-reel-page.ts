// The Date Reel page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Date Reel page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DateReelDemoId =
  | 'date-reel-basic'
  | 'date-reel-controlled'
  | 'date-reel-limits'
  | 'date-reel-locale'
  | 'date-reel-form'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const DATE_REEL_PAGE: DocPage = {
  slug: 'date-reel',
  group: 'glass',
  title: 'Date Reel',
  description: 'A date and time input made of spinning wheels.',
  blocks: [
    { type: 'h', text: 'A date and a time' },
    {
      type: 'p',
      text: "Drag or scroll a reel, or focus one and use the arrow keys. `bg-stage`, `text-ui` and `text-muted-foreground` are this site's classes for the stage and its text.",
    },
    { type: 'demo', demo: 'date-reel-basic', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'p', text: 'The page owns the value, so the buttons and the reels change the same state.' },
    { type: 'demo', demo: 'date-reel-controlled', react: true },
    { type: 'h', text: 'Earliest and latest' },
    { type: 'p', text: 'The date alone, and the reels stop at the limits.' },
    { type: 'demo', demo: 'date-reel-limits', react: true },
    { type: 'h', text: 'Language and clock' },
    {
      type: 'p',
      text: 'The same moment in German on a 24 hour clock and in English on a 12 hour one, and a time on its own.',
    },
    { type: 'demo', demo: 'date-reel-locale', react: true },
    { type: 'h', text: 'In a form' },
    { type: 'p', text: "The ISO value goes into the form under the picker's name." },
    { type: 'demo', demo: 'date-reel-form', react: true },
  ],
}
