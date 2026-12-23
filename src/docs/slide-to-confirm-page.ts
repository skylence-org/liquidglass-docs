// The Slide to Confirm page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { SLIDE_TO_CONFIRM_PROPS } from './slide-to-confirm-api.ts'

/** The Slide to Confirm page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SlideToConfirmDemoId =
  | 'slide-alarm'
  | 'slide-basic'
  | 'slide-reset'
  | 'slide-disabled'
  | 'slide-async'
  | 'slide-form'

export const SLIDE_TO_CONFIRM_PAGE: DocPage = {
  slug: 'slide-to-confirm',
  group: 'glass',
  title: 'Slide to Confirm',
  description: 'A track you drag a glass thumb along to confirm, for actions that should not happen by accident.',
  blocks: [
    {
      type: 'p',
      text: '`GlassSlideToConfirm` asks for a movement that nobody makes by accident: sending money, stopping an alarm. Use it for one action on a page. Where a mistake can be undone take an [Action button](action-button), and where there is something to read first a [Dialog](dialog).',
    },
    {
      type: 'p',
      text: 'It needs no `backdrop`. The thumb turns to glass while it is held; without WebGL2 it is a plain disc, and everything works the same.',
    },
    { type: 'h', text: 'An alarm' },
    { type: 'demo', demo: 'slide-alarm' },
    { type: 'p', text: '`fill` is off here, so the track stays clear until the thumb is at the end.' },
    { type: 'h', text: 'Drag to confirm' },
    { type: 'demo', demo: 'slide-basic' },
    {
      type: 'p',
      text: 'The end of the track confirms at once. Let go past nine tenths, or flick the thumb past the middle, and it goes there by itself. The classes `bg-stage`, `text-ui` and `text-muted-foreground` belong to this site.',
    },
    { type: 'h', text: 'Pending and done' },
    { type: 'demo', demo: 'slide-reset' },
    { type: 'p', text: 'Without `resetAfter` a success is for good, which suits an action that is done once.' },
    { type: 'h', text: 'Disabled' },
    { type: 'demo', demo: 'slide-disabled' },
    {
      type: 'p',
      text: 'Say near the track why it is out of use. It cannot get the focus, so a keyboard user passes it by.',
    },
    { type: 'h', text: 'An action that takes time' },
    { type: 'demo', demo: 'slide-async' },
    {
      type: 'p',
      text: 'Put what to do next in `errorLabel`: it takes the place of the instruction. The rest of the story goes in the page.',
    },
    { type: 'h', text: 'In a form, by keyboard' },
    { type: 'demo', demo: 'slide-form' },
    {
      type: 'p',
      text: 'The track is no submit button. Its action checks the form and sends it, and throws when a field is not valid, which sends the thumb back.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassSlideToConfirm', selector: 'div[lgGlassSlideToConfirm]', rows: SLIDE_TO_CONFIRM_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a native slider with the instruction as its name. What it says while it works, when it is done and when it failed is read out.',
        'The arrow keys move the thumb by a tenth. End goes to the end and confirms, Home goes back.',
        'Hold Space or Enter and the thumb goes to the end; let go early and it goes back. A short press does not confirm.',
        'Under reduced motion the thumb does not glide or spring.',
      ],
    },
  ],
}
