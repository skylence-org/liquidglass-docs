// The Toast page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { TOASTER_PROPS, TOAST_OPTIONS } from './toast-api.ts'

/** The Toast page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type ToastDemoId =
  | 'toast-basic'
  | 'toast-kinds'
  | 'toast-action'
  | 'toast-stack'
  | 'toast-position'
  | 'toast-gather'

export const TOAST_PAGE: DocPage = {
  slug: 'toast',
  group: 'glass',
  title: 'Toast',
  description: 'Short glass notices that stack at the edge of the screen.',
  blocks: [
    {
      type: 'p',
      text: 'A toast tells what just happened, in a line or two, and goes by itself: saved, sent, archived. Do not put anything in it that people must not miss. For a question that needs an answer take a [Dialog](dialog); for the result of one button, an [Action button](action-button) says it where people look.',
    },
    {
      type: 'p',
      text: 'Put one `GlassToaster` in your app, near the root, and call `toast()` from anywhere, plain code included. On the server `toast()` does nothing.',
    },
    { type: 'h', text: 'Notify' },
    { type: 'demo', demo: 'toast-basic' },
    {
      type: 'p',
      text: 'A toast that is asked for before the toaster is there is not lost: it shows as soon as the toaster does.',
    },
    { type: 'h', text: 'Kinds' },
    { type: 'demo', demo: 'toast-kinds' },
    {
      type: 'p',
      text: 'For work that takes a while, hand the promise to `toast.promise`: one toast then goes from loading to the result. For steps of your own, keep the id that `toast.loading` returns and change that toast with `toast.update`.',
    },
    { type: 'h', text: 'Action and dismiss' },
    { type: 'demo', demo: 'toast-action' },
    {
      type: 'p',
      text: 'A toast with a button deserves more time. The clock stops while the mouse or the focus is on the toasts, but a reader may still be on their way: give it a longer `duration`, or `0`.',
    },
    { type: 'h', text: 'A stack of toasts' },
    { type: 'demo', demo: 'toast-stack' },
    {
      type: 'p',
      text: 'Toasts over `maxVisible` are not dropped: they wait, and come as others go. A press on the pile opens it as a list.',
    },
    { type: 'h', text: 'Position' },
    { type: 'demo', demo: 'toast-position' },
    {
      type: 'p',
      text: 'A toast is swiped off towards the edge it stands on, or the side it is aligned to. On a phone, `bottom` is within reach of the thumb.',
    },
    { type: 'h', text: 'The page leans in' },
    { type: 'demo', demo: 'toast-gather' },
    { type: 'p', text: 'The page leans once for each toast. Where toasts come often, turn `gather` off.' },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassToaster', selector: '[lgGlassToaster]', rows: TOASTER_PROPS },
    {
      type: 'p',
      text: '`toast(options)` shows a toast and returns its id. `toast.success`, `info`, `warning`, `error` and `loading` take the same options, or a string:',
    },
    { type: 'fields', of: 'GlassToastOptions', rows: TOAST_OPTIONS },
    {
      type: 'list',
      items: [
        '`toast.update(id, options)` changes a toast that is still there.',
        '`toast.dismiss(id)` closes one, and without an id all of them.',
        '`toast.promise(promise, { loading, success, error })` follows a promise, and returns it.',
      ],
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'A screen reader says an error or a warning at once, and the others when it is done with what it was saying.',
        'F6 moves the focus to the toasts. Escape folds an open list, or closes the toast that has the focus.',
        'The time stands still while the mouse or the focus is on the toasts.',
        'Under reduced motion the page does not lean.',
      ],
    },
  ],
}
