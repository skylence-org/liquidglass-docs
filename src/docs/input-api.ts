// The rows of the Input page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { FIELD_ROWS, INPUT_REF, NATIVE, STYLE } from './control-api.ts'

/** The text, by its event: React hands on the browser's, the others have one of their own. */
const CHANGED = 'The new text, at every edit. The clear button counts as one.'

export const INPUT_PROPS: PropRow[] = [
  { name: 'value', type: 'string | number', twoWay: true, description: 'The text, when you keep the state.' },
  {
    name: 'defaultValue',
    type: 'string | number',
    description: 'The text it starts with, when the field keeps its own state.',
  },
  {
    name: 'onChange',
    type: '(event: ChangeEvent) => void',
    description: "The input's own event, at every edit. The clear button counts as one.",
    differs: {
      vue: { name: '@valueChange', type: '(value: string) => void', description: CHANGED },
      svelte: { name: 'onValueChange', type: '(value: string) => void', description: CHANGED },
      solid: { name: 'onValueChange', type: '(value: string) => void', description: CHANGED },
      angular: { name: '(valueChange)', type: 'string', description: CHANGED },
    },
  },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The field is 32, 40 or 48 px high.' },
  {
    name: 'start',
    type: 'ReactNode',
    description: 'What stands before the text: an icon, `https://`. A press on it puts the cursor in the field.',
    differs: { vue: { name: '#start', type: 'slot' } },
  },
  {
    name: 'end',
    type: 'ReactNode',
    description: 'What stands after the text: an icon, `.com`.',
    differs: { vue: { name: '#end', type: 'slot' } },
  },
  {
    name: 'clearable',
    type: 'boolean',
    default: 'true',
    description: 'A button that empties the field, shown while there is text.',
  },
  {
    name: 'clearLabel',
    type: 'string',
    default: "'Clear'",
    description: 'The name of that button for a screen reader, in the language of your page.',
  },
  {
    name: 'shake',
    type: 'boolean',
    default: 'true',
    description: 'Shake when the value fails its check: on a submit, or when `aria-invalid` comes on.',
  },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description: 'What lies under the field. The glass is drawn from it, on the webgl2 tier.',
  },
  ...FIELD_ROWS,
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes behind the field.',
  },
  { name: 'tier', type: "'css' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  {
    name: 'className',
    type: 'string',
    description: 'The class of the field: its width, which is 18rem without one, and its place.',
  },
  { name: 'style', type: 'CSSProperties', description: 'The style of the field.', differs: STYLE },
  {
    name: 'inputClassName',
    type: 'string',
    description: 'The class of the `<input>` inside.',
    differs: {
      vue: { name: 'inputClass' },
      svelte: { name: 'inputClass' },
      solid: { name: 'inputClass' },
      angular: { name: 'inputClass' },
    },
  },
  INPUT_REF,
  {
    name: '…rest',
    type: 'input attributes',
    description:
      'Passed to the `<input>`: `id`, `name`, `type`, `placeholder`, `required`, `disabled`, `autocomplete` and the rest.',
    differs: {
      angular: {
        type: 'inputs',
        description: `Passed to the \`<input>\`: \`type\`, \`placeholder\`, \`autocomplete\`, \`inputmode\`, \`readonly\`, ${NATIVE}. Any other attribute goes in \`inputAttributes\`, an object.`,
      },
    },
  },
]

export const INPUT_ERROR_PROPS: PropRow[] = [
  {
    name: 'match',
    type: 'keyof ValidityState | true',
    description:
      "The problem it is the message for: `'valueMissing'`, `'typeMismatch'` and the other flags of the browser, or `true` for an error of your own, with `aria-invalid` on the field. Left out, any problem.",
  },
  {
    name: 'hideAfter',
    type: 'number',
    default: '2000',
    description: 'How long the pill stays, in ms. `0` keeps it for as long as the value is wrong.',
  },
  {
    name: 'onShownChange',
    type: '(shown: boolean) => void',
    description: 'Called as the pill comes in and as it goes. It takes no room, so here you can make some.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'The message.',
    differs: { vue: { name: '#default', type: 'slot' }, svelte: { type: 'Snippet' }, angular: null },
  },
  { name: 'className', type: 'string', native: true, description: 'The class of what the pill hangs from.' },
]
