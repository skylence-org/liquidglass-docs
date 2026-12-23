// The Dialog page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { DIALOG_CLOSE_PROPS, DIALOG_CONTENT_PROPS, DIALOG_FOOTER_PROPS, DIALOG_PROPS } from './dialog-api.ts'
import { TRIGGER_PROPS } from './popup-api.ts'

/** The Dialog page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DialogDemoId =
  | 'dialog-modal'
  | 'dialog-alert'
  | 'dialog-trash'
  | 'dialog-nonmodal'
  | 'dialog-controlled'
  | 'dialog-form'
  | 'dialog-scroll'

export const DIALOG_PAGE: DocPage = {
  slug: 'dialog',
  group: 'glass',
  title: 'Dialog',
  description: 'A modal glass pane, alerts included.',
  blocks: [
    {
      type: 'p',
      text: '`GlassDialog` asks for one thing before the user goes on: a name, a choice, a yes. It takes the page out of use while it is open, so keep it for what cannot wait. For something small beside a button take a [Popover](popover), for news that needs no answer a [Toast](toast).',
    },
    {
      type: 'p',
      text: 'The pane frosts the page behind it with `glass.css`. Give it a `backdrop`, a picture of what is behind it, and it is drawn as real glass on the webgl2 tier.',
    },
    { type: 'h', text: 'Modal' },
    { type: 'demo', demo: 'dialog-modal' },
    {
      type: 'p',
      text: 'The form in it has `method="dialog"`: when it is submitted and valid, the browser closes the dialog. The focus goes back to the button that opened it.',
    },
    { type: 'h', text: 'Alert' },
    { type: 'demo', demo: 'dialog-alert' },
    {
      type: 'p',
      text: '`alert` is for a question that must be answered. The focus starts on the first answer, so put the one that does no harm first. Each answer has a `value`, and that is what you are told.',
    },
    { type: 'h', text: 'Empty the trash?' },
    { type: 'demo', demo: 'dialog-trash' },
    {
      type: 'p',
      text: 'The main answer is blue here and not red: the user asked for this. Red is for an answer that destroys something they did not come for, such as throwing away unsaved work.',
    },
    { type: 'h', text: 'Inline' },
    { type: 'demo', demo: 'dialog-nonmodal' },
    {
      type: 'p',
      text: '`inline` keeps the pane and its dim inside a frame, for a preview of an app or a part of a page. The rest of the page still works.',
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'dialog-controlled' },
    {
      type: 'p',
      text: 'A press outside is only a request, and here it is refused. You are also told the reason, so you can refuse one way to close it and allow another.',
    },
    { type: 'h', text: 'A form in a dialog' },
    { type: 'demo', demo: 'dialog-form' },
    {
      type: 'p',
      text: 'A required field that is empty keeps the dialog open. Cancel is not a submit button, so it closes the dialog without the check.',
    },
    { type: 'h', text: 'Long content' },
    { type: 'demo', demo: 'dialog-scroll' },
    {
      type: 'p',
      text: 'The pane itself does not scroll. Put the long part in a box of its own with `overflow-y: auto`, and the title and the answers stay in view.',
    },
    { type: 'h', text: 'API reference' },
    {
      type: 'props',
      of: 'GlassDialog',
      selector: '[lgGlassDialog]',
      rows: DIALOG_PROPS,
    },
    {
      type: 'props',
      of: 'GlassDialogTrigger',
      selector: '[lgGlassDialogTrigger]',
      rows: TRIGGER_PROPS,
      like: 'GlassButton',
    },
    { type: 'props', of: 'GlassDialogContent', selector: 'dialog[lgGlassDialogContent]', rows: DIALOG_CONTENT_PROPS },
    { type: 'props', of: 'GlassDialogClose', selector: 'button[lgGlassDialogClose]', rows: DIALOG_CLOSE_PROPS },
    { type: 'props', of: 'GlassDialogFooter', selector: 'div[lgGlassDialogFooter]', rows: DIALOG_FOOTER_PROPS },
    {
      type: 'p',
      text: '`GlassDialogTitle`, `GlassDialogDescription` and `GlassDialogIcon` hold the title, the text under it and an icon over it.',
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a native `<dialog>`: while it is open Tab stays inside it, and the page behind it is out of reach for a screen reader too.',
        'The title is its name and the description is read after it. Without a `GlassDialogTitle`, give the content an `aria-label`.',
        'Escape closes it, and so does Command-Period on a Mac. The focus starts on what Tab reaches first.',
        'An alert is an `alertdialog`: a screen reader reads its text at once.',
      ],
    },
  ],
}
