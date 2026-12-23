// The Date Reel page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { DATE_REEL_PROPS } from './date-reel-api.ts'

/** The Date Reel page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DateReelDemoId =
  | 'date-reel-basic'
  | 'date-reel-controlled'
  | 'date-reel-limits'
  | 'date-reel-locale'
  | 'date-reel-form'

export const DATE_REEL_PAGE: DocPage = {
  slug: 'date-reel',
  group: 'glass',
  title: 'Date Reel',
  description: 'A date and time input made of spinning wheels.',
  blocks: [
    {
      type: 'p',
      text: '`GlassDateReel` sets a date, a time or both by turning reels. It suits a value near the one that is shown, such as a reminder for tonight or an alarm. For a date that people know by heart, such as a birthday, typing in a native date field is quicker.',
    },
    { type: 'p', text: 'It is not glass: the reels turn behind a flat band. So it needs no `backdrop` and no WebGL2.' },
    { type: 'h', text: 'A date and a time' },
    { type: 'demo', demo: 'date-reel-basic' },
    {
      type: 'p',
      text: 'Every reel is also a number field: Tab to it and type. The classes `bg-stage`, `text-ui` and `text-muted-foreground` belong to this site.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'date-reel-controlled' },
    {
      type: 'p',
      text: 'You hear of a new value when the reel has come to rest, and not of everything that passes by.',
    },
    { type: 'h', text: 'Earliest and latest' },
    { type: 'demo', demo: 'date-reel-limits' },
    {
      type: 'p',
      text: 'The limits also set the years on the reel. Give both when only a short time counts, or people turn through 120 years.',
    },
    { type: 'h', text: 'Language and clock' },
    { type: 'demo', demo: 'date-reel-locale' },
    {
      type: 'p',
      text: 'The value is the same text in every language. It has no time zone: it is the time on the clock of the user.',
    },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'date-reel-form' },
    {
      type: 'p',
      text: 'Until a reel is turned there is no value, and the form sends an empty text. Give it a `defaultValue` when now, or any other start, is an answer too.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassDateReel', selector: 'div[lgGlassDateReel]', rows: DATE_REEL_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'The picker is a `group`. Give it an `aria-label` that says what the date is for.',
        'Each reel is a number field that says its value in words, such as the name of the month.',
        'The arrow keys go one entry up or down, Page Up and Page Down a few, Home and End to the first and the last.',
        'Under reduced motion the reels do not turn: they jump to the new entry.',
      ],
    },
  ],
}
