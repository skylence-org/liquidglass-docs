// The rows of the Dialog page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

export const DIALOG_PROPS: PropRow[] = [
  { name: 'open', type: 'boolean', twoWay: true, description: 'Whether it is open, when you keep the state.' },
  {
    name: 'defaultOpen',
    type: 'boolean',
    default: 'false',
    description: 'Whether it starts open, when the dialog keeps its own state.',
  },
  {
    name: 'onOpenChange',
    type: '(open, { reason, returnValue }) => void',
    description:
      "It wants to open or close. `reason` is `'trigger'`, `'escape'`, `'outside'`, `'close'`, `'form'`, `'browser'` or `'hidden'`; `returnValue` is the `value` of the button that closed it.",
    differs: { angular: { type: 'boolean', description: 'It wants to open or close.' } },
  },
  {
    name: '(openChangeDetails)',
    type: '{ open, reason, returnValue }',
    only: ['angular'],
    description:
      "The same, and why. `reason` is `'trigger'`, `'escape'`, `'outside'`, `'close'`, `'form'`, `'browser'` or `'hidden'`; `returnValue` is the `value` of the button that closed it.",
  },
  {
    name: 'modal',
    type: "boolean | 'trap-focus'",
    default: 'true',
    description:
      "Over a page that is out of use. `false` is beside the page, with nothing dimmed. `'trap-focus'` dims the page and keeps Tab inside, and the page still works.",
  },
  {
    name: 'alert',
    type: 'boolean',
    default: 'false',
    description:
      'A question that must be answered: a press outside does not close it, and the focus starts on the first answer.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'The trigger, if there is one, and the content.',
    differs: { vue: { name: '#default', type: 'slot' }, svelte: { type: 'Snippet' }, angular: null },
  },
]

export const DIALOG_TRIGGER_PROPS: PropRow[] = [
  {
    name: 'asChild',
    type: 'boolean',
    default: 'false',
    description: 'Put the trigger on the one element inside it, a button of your own.',
    differs: {
      svelte: {
        name: 'child',
        type: 'Snippet<[props]>',
        description: 'Draws a button of your own. Spread what it is given on that button.',
      },
      solid: {
        name: 'as',
        type: 'string | Component',
        description: 'A button of your own: the name of an element, or a component that hands its props on to one.',
      },
      angular: null,
    },
  },
  {
    name: '…rest',
    type: 'GlassButton props',
    description: 'Everything a [Button](button) takes, since the trigger is one.',
    differs: {
      angular: {
        name: '[lgGlassButton]',
        type: 'attribute',
        description:
          'Put it on the same element and the trigger is a [Button](button). Without it, the button is your own.',
      },
    },
  },
]

export const DIALOG_CONTENT_PROPS: PropRow[] = [
  {
    name: 'dim',
    type: 'number',
    default: '0.3',
    description: 'How dark the page behind it gets, from 0 to 1.',
  },
  {
    name: 'closeOnEscape',
    type: 'boolean',
    default: 'true',
    description: 'Whether Escape asks to close it, and Command-Period on a Mac.',
  },
  {
    name: 'closeOnOutsidePress',
    type: 'boolean',
    default: 'true',
    description: 'Whether a press on the page behind it asks to close it. An alert never does.',
  },
  {
    name: 'inline',
    type: 'boolean',
    default: 'false',
    description: 'Keep the dialog and its dim inside the box around it, the nearest one with a `position`.',
  },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description:
      'A picture of the page behind the pane. The glass is drawn from it, on the webgl2 tier; without it `glass.css` frosts the page itself.',
  },
  {
    name: 'tint',
    type: 'number',
    default: '0.6',
    description: "How much of the glass's own colour covers what is behind it: 0 is clear, 1 opaque.",
  },
  {
    name: 'blur',
    type: 'number',
    default: '10.25',
    description: 'How much it frosts what is behind it, in px like CSS `blur()`.',
  },
  {
    name: 'optics',
    type: 'GlassOptics',
    description: "Fine-tuning of the glass, merged over the pane's own; `dark` holds the values of dark glass.",
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  ...elementRows('dialog', 'HTMLDialogElement', 'pane', '`id`, `aria-label`'),
]

export const DIALOG_CLOSE_PROPS: PropRow[] = [
  {
    name: 'variant',
    type: "'quiet' | 'solid' | 'destructive'",
    default: "'quiet'",
    description: 'Soft for Cancel, blue for the main answer, red for one that destroys something.',
  },
  { name: 'value', type: 'string', native: true, description: 'What the dialog reports as `returnValue`.' },
  {
    name: 'action',
    type: '(event) => unknown',
    description: 'Runs on a press. Return a promise, and the dialog stays open until it settles.',
  },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    native: true,
    description: '`submit` answers with the form around it, which closes the dialog once it is valid.',
  },
  {
    name: '…rest',
    type: 'button attributes',
    description: 'Passed to the `<button>`: `disabled`, its class, its events and the rest.',
  },
]

export const DIALOG_FOOTER_PROPS: PropRow[] = [
  {
    name: 'stack',
    type: 'boolean',
    description: 'Whether the answers stand on each other. Left out, they do from three on.',
  },
]
