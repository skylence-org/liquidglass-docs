// The Popover page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Popover page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type PopoverDemoId =
  | 'popover-basic'
  | 'popover-placement'
  | 'popover-controlled'
  | 'popover-form'
  | 'popover-align'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const POPOVER_PAGE: DocPage = {
  slug: 'popover',
  group: 'glass',
  title: 'Popover',
  description: 'Floating glass content anchored to the element that opens it.',
  blocks: [
    { type: 'h', text: 'Open and close' },
    {
      type: 'p',
      text: "The button opens it; the button again, Escape, a press outside or the close part shuts it. `bg-stage`, `bg-foreground`, `text-background`, `text-ui`, `text-foreground`, `text-muted-foreground`, `bg-background` and `border-border` are this site's classes for the stage, the buttons, the field and the text.",
    },
    { type: 'demo', demo: 'popover-basic', react: true },
    { type: 'h', text: 'Placement' },
    { type: 'p', text: 'Each button opens its popover on another side, and it flips when the page has no room.' },
    { type: 'demo', demo: 'popover-placement', react: true },
    { type: 'h', text: 'Controlled' },
    { type: 'p', text: 'The page owns open, and hears why the popover wants to change.' },
    { type: 'demo', demo: 'popover-controlled', react: true },
    { type: 'h', text: 'A form inside' },
    { type: 'p', text: 'A valid submit shuts it; Cancel shuts it without saving.' },
    { type: 'demo', demo: 'popover-form', react: true },
    { type: 'h', text: 'Align and cover' },
    { type: 'p', text: 'Lined up with the start, middle or end of the button, or laid over it from its edge.' },
    { type: 'demo', demo: 'popover-align', react: true },
  ],
}
