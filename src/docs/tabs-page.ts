// The Tabs page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Tabs page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type TabsDemoId =
  | 'tabs-distance'
  | 'tabs-basic'
  | 'tabs-controlled'
  | 'tabs-disabled'
  | 'tabs-vertical'
  | 'tabs-panels'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const TABS_PAGE: DocPage = {
  slug: 'tabs',
  group: 'glass',
  title: 'Tabs',
  description: 'A segmented control whose glass lens slides to the tab you pick.',
  blocks: [
    { type: 'h', text: 'A figure that follows the tabs' },
    { type: 'demo', demo: 'tabs-distance', react: true },
    { type: 'h', text: 'Tabs of their own' },
    {
      type: 'p',
      text: "Click a tab, or use the arrow keys, Home and End. `bg-stage`, `text-ui` and `text-muted-foreground` are this site's classes for the stage and its text.",
    },
    { type: 'demo', demo: 'tabs-basic', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'p', text: 'The page owns the value, so the buttons and the tabs move the same state.' },
    { type: 'demo', demo: 'tabs-controlled', react: true },
    { type: 'h', text: 'A disabled tab' },
    { type: 'p', text: 'A disabled tab cannot be chosen and the arrow keys skip it.' },
    { type: 'demo', demo: 'tabs-disabled', react: true },
    { type: 'h', text: 'Vertical' },
    { type: 'p', text: 'Stacked tabs with their panels beside them; the up and down arrows move the choice.' },
    { type: 'demo', demo: 'tabs-vertical', react: true },
    { type: 'h', text: 'With panels' },
    { type: 'p', text: 'Each GlassTabPanel is shown while the tab with its value is chosen.' },
    { type: 'demo', demo: 'tabs-panels', react: true },
  ],
}
