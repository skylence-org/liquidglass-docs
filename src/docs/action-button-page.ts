// The Action Button page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { ACTION_BUTTON_PROPS } from './action-button-api.ts'

/** The Action Button page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ActionButtonDemoId =
  | 'action-button-basic'
  | 'action-button-failure'
  | 'action-button-reset'
  | 'action-button-form'
  | 'action-button-options'

export const ACTION_BUTTON_PAGE: DocPage = {
  slug: 'action-button',
  group: 'glass',
  title: 'Action Button',
  description: 'A button that runs its action in place and shows how it went: working, done or failed.',
  blocks: [
    {
      type: 'p',
      text: '`GlassActionButton` runs one action that takes a moment, such as saving or sending, and tells how it goes on the button itself. For a press that has its effect at once, take a [Button](button). For an action that must not happen by accident, take [Slide to confirm](slide-to-confirm).',
    },
    {
      type: 'p',
      text: 'Clear glass needs a `backdrop`; tinted glass takes the background colour of the button and needs none. Without WebGL2, `glass.css` draws the button and all its states work the same.',
    },
    { type: 'h', text: 'Press, wait, done' },
    { type: 'demo', demo: 'action-button-basic' },
    {
      type: 'p',
      text: 'Hand back the promise of your action, and the button is busy until it settles. A second press in the meantime does nothing, so nothing is sent twice.',
    },
    { type: 'h', text: 'When it fails' },
    { type: 'demo', demo: 'action-button-failure' },
    {
      type: 'p',
      text: 'After a failure the button can be pressed again at once. It shows `errorLabel` and no more than that: say on the page what went wrong.',
    },
    { type: 'h', text: 'Back to idle' },
    { type: 'demo', demo: 'action-button-reset' },
    {
      type: 'p',
      text: 'A success stays until you say otherwise. `resetAfter` starts the button over by itself; a new `resetKey` does it when something else changes, such as the text that was saved.',
    },
    { type: 'h', text: 'In a form' },
    { type: 'demo', demo: 'action-button-form' },
    {
      type: 'p',
      text: 'It is the submit button of the form: Enter in the field presses it, and a press while it is busy does not submit again.',
    },
    { type: 'h', text: 'Sizes, tint and disabled' },
    { type: 'demo', demo: 'action-button-options' },
    {
      type: 'p',
      text: 'The button is as wide as its label, so it changes with it. Where that moves what stands beside it, give the button a `min-width`.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassActionButton', selector: 'button[lgGlassActionButton]', rows: ACTION_BUTTON_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a `<button>`: Enter and Space press it. While it is busy it keeps the focus and is marked `aria-busy`.',
        'A screen reader hears the labels for busy, done and failed as they come.',
        'Under reduced motion the glass does not swell when the action is done.',
      ],
    },
  ],
}
