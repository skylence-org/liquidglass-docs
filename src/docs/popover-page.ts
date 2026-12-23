// The Popover page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { POPOVER_CLOSE_PROPS, POPOVER_CONTENT_PROPS, POPOVER_PROPS } from './popover-api.ts'
import { TRIGGER_PROPS } from './popup-api.ts'

/** The Popover page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type PopoverDemoId =
  | 'popover-basic'
  | 'popover-placement'
  | 'popover-controlled'
  | 'popover-form'
  | 'popover-align'

export const POPOVER_PAGE: DocPage = {
  slug: 'popover',
  group: 'glass',
  title: 'Popover',
  description: 'Floating glass content anchored to the element that opens it.',
  blocks: [
    {
      type: 'p',
      text: '`GlassPopover` opens a small pane beside its button, for something that belongs there: a few details, one field, a choice with an explanation. The page goes on working around it. For a list of actions take a [Menu](menu), and for something that must be answered first a [Dialog](dialog).',
    },
    {
      type: 'p',
      text: 'Two backdrops play a part. The one on the trigger is for the glass of the button. The pane frosts the page by itself with `glass.css`, and takes a `backdrop` of its own if you want it drawn as real glass.',
    },
    { type: 'h', text: 'Open and close' },
    { type: 'demo', demo: 'popover-basic', quick: true },
    {
      type: 'p',
      text: 'A press on a `GlassPopoverClose` runs your own handler first and closes the popover after it. Call `event.preventDefault()` in the handler and it stays open.',
    },
    { type: 'h', text: 'Placement' },
    { type: 'demo', demo: 'popover-placement' },
    { type: 'p', text: 'The side is a wish. Where the page has no room for it, the popover opens on the other side.' },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'popover-controlled' },
    {
      type: 'p',
      text: 'You are asked before it opens and before it closes, with the reason. If you do not change `open`, nothing happens.',
    },
    { type: 'h', text: 'A form inside' },
    { type: 'demo', demo: 'popover-form' },
    {
      type: 'p',
      text: 'Save is a submit button and not a `GlassPopoverClose`: so the browser checks the field first, and your submit handler closes the popover.',
    },
    { type: 'h', text: 'Align and cover' },
    { type: 'demo', demo: 'popover-align' },
    {
      type: 'p',
      text: 'With `over` the pane covers its button, so the button must not say anything that is still needed while it is open.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassPopover', selector: '[lgGlassPopover]', rows: POPOVER_PROPS },
    {
      type: 'props',
      of: 'GlassPopoverTrigger',
      selector: '[lgGlassPopoverTrigger]',
      rows: TRIGGER_PROPS,
      like: 'GlassButton',
    },
    { type: 'props', of: 'GlassPopoverContent', selector: 'div[lgGlassPopoverContent]', rows: POPOVER_CONTENT_PROPS },
    { type: 'props', of: 'GlassPopoverClose', selector: 'button[lgGlassPopoverClose]', rows: POPOVER_CLOSE_PROPS },
    {
      type: 'p',
      text: '`GlassPopoverTitle` and `GlassPopoverDescription` hold the title and the text under it. The pane is 18rem wide until a class or a style says otherwise, and does not scroll: put long content in a box of its own.',
    },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'The pane is a `dialog` with the title as its name and the description read after it. Without a `GlassPopoverTitle`, give the content an `aria-label`.',
        'The button says whether the pane is open. Closing it with Escape puts the focus back on the button.',
        'Tab past the end of the pane goes on in the page and closes it. Shift+Tab at its start goes back to the button and leaves it open.',
        'With `closeOnOutsidePress` off, only Escape, the button and a `GlassPopoverClose` close it. Put such a close button in it.',
      ],
    },
  ],
}
