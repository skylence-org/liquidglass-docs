// The Badge page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { BADGE_PROPS } from './badge-api.ts'

/** The Badge page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type BadgeDemoId = 'badge-basic' | 'badge-dot' | 'badge-count' | 'badge-label' | 'badge-flow' | 'badge-card'

export const BADGE_PAGE: DocPage = {
  slug: 'badge',
  group: 'glass',
  title: 'Badge',
  description: 'A small glass label for a count or a status.',
  blocks: [
    {
      type: 'p',
      text: '`GlassBadge` marks something else on the page: a product that is new, three unread messages, a friend who is online. It does nothing when it is pressed. For a label that does something, take a small [Button](button).',
    },
    {
      type: 'p',
      text: 'It needs no `backdrop`: the glass bends a small picture of the colour and the text of the badge itself. Without WebGL2, `glass.css` draws a plain pill in which the label still flows.',
    },
    { type: 'h', text: 'A badge on a card' },
    { type: 'demo', demo: 'badge-basic' },
    {
      type: 'p',
      text: 'Your class puts the badge in its place: here on the corner of a card that has `position: relative`.',
    },
    { type: 'h', text: 'A dot for a status' },
    { type: 'demo', demo: 'badge-dot' },
    {
      type: 'p',
      text: 'A dot has no text, so a screen reader passes it by until you name it. Each of these says its status in `aria-label`: a colour alone tells nothing to someone who does not see it.',
    },
    { type: 'h', text: 'A count' },
    { type: 'demo', demo: 'badge-count' },
    {
      type: 'p',
      text: 'Over `max` the badge shows `99+`. With `announce` a screen reader says each new count: good for the one badge that matters, too much for one in every row of a list.',
    },
    { type: 'h', text: 'A label' },
    { type: 'demo', demo: 'badge-label' },
    { type: 'p', text: 'The label is drawn into the glass, so it is text alone: an icon does not fit in it.' },
    { type: 'h', text: 'Flowing text' },
    { type: 'demo', demo: 'badge-flow' },
    {
      type: 'p',
      text: 'Point at a card and its label flows faster. What counts is the nearest element around the badge that has a `position`, not the badge alone.',
    },
    { type: 'h', text: 'Colours on a card' },
    { type: 'demo', demo: 'badge-card' },
    {
      type: 'p',
      text: 'The last badge has a `tint` of 1: its colour covers the glass whole, which keeps it quiet beside the other two.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassBadge', selector: 'span[lgGlassBadge]', rows: BADGE_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'The text is in the page once, as text, however often it flows by.',
        'A 3 on a bell says little when it is read out. Give the badge an `aria-label`, such as `3 unread messages`.',
        'With `announce` the badge has `role="status"`, so a new count is said when the screen reader is done with what it was saying.',
        'Under reduced motion the label stands still, in the middle.',
      ],
    },
  ],
}
