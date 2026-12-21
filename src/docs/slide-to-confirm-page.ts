// The Slide to Confirm page, kept apart from the page list.

import type { DocPage } from './content.ts'

/** The Slide to Confirm page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SlideToConfirmDemoId =
  | 'slide-alarm'
  | 'slide-basic'
  | 'slide-reset'
  | 'slide-disabled'
  | 'slide-async'
  | 'slide-form'

// Only the examples so far; the text, the API table and the other frameworks come later.
export const SLIDE_TO_CONFIRM_PAGE: DocPage = {
  slug: 'slide-to-confirm',
  group: 'glass',
  title: 'Slide to Confirm',
  description: 'A track you drag a glass thumb along to confirm, for actions that should not happen by accident.',
  blocks: [
    { type: 'h', text: 'An alarm' },
    { type: 'demo', demo: 'slide-alarm', react: true },
    { type: 'h', text: 'Drag to confirm' },
    {
      type: 'p',
      text: "Drag the thumb to the end, let go past nine tenths of the track, or flick it forward past the middle. The label shimmers by default (a text mask); every example here but the alarm turns that off with `shimmer={false}`. `bg-stage`, `bg-foreground`, `text-background`, `text-ui`, `text-foreground`, `text-muted-foreground`, `bg-background` and `border-border` are this site's classes for the stage, the buttons, the fields and the text.",
    },
    { type: 'demo', demo: 'slide-basic', react: true },
    { type: 'h', text: 'Pending and done' },
    { type: 'p', text: 'Labels for the wait and the success, and the track opens again after a time you choose.' },
    { type: 'demo', demo: 'slide-reset', react: true },
    { type: 'h', text: 'Disabled' },
    { type: 'p', text: 'A disabled track cannot be dragged or focused.' },
    { type: 'demo', demo: 'slide-disabled', react: true },
    { type: 'h', text: 'An action that takes time' },
    {
      type: 'p',
      text: 'The track waits for the promise; a rejection springs the thumb back and shows the error label.',
    },
    { type: 'demo', demo: 'slide-async', react: true },
    { type: 'h', text: 'In a form, by keyboard' },
    {
      type: 'p',
      text: 'The track sends the form once its fields are valid. Tab to it, then use the arrow keys, End, or hold Space or Enter.',
    },
    { type: 'demo', demo: 'slide-form', react: true },
  ],
}
