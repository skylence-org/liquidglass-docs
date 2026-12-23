// The rows of the Action Button page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

const LABEL = { name: 'label' }

export const ACTION_BUTTON_PROPS: PropRow[] = [
  {
    name: 'children',
    type: 'string',
    description: 'The label, as text. Required.',
    differs: { vue: { name: '#default', type: 'slot, text alone' }, svelte: LABEL, angular: LABEL },
  },
  {
    name: 'onAction',
    type: '() => unknown',
    description: 'What a press runs. Return a promise, and the button is busy until it settles. Required.',
    differs: { angular: { name: 'action' } },
  },
  {
    name: 'onActionError',
    type: '(error: unknown) => void',
    description: 'Called with the error when the action throws or its promise rejects.',
  },
  { name: 'pendingLabel', type: 'string', description: 'The label while the action runs. Left out, the label stays.' },
  {
    name: 'successLabel',
    type: 'string',
    description: 'The label once the action is done. Left out, the label stays.',
  },
  {
    name: 'errorLabel',
    type: 'string',
    description: 'The label after a failure, until the next press. Left out, the label stays.',
  },
  {
    name: 'resetAfter',
    type: 'number',
    default: '0',
    description: 'How long a success stays before the button starts over, in ms. `0` is for good.',
  },
  {
    name: 'resetKey',
    type: 'unknown',
    description: 'Change it to start over. The result of an action that still runs is dropped.',
  },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The button is 32, 40 or 48 px high.' },
  {
    name: 'icon',
    type: 'ReactNode',
    description: 'The icon before the action runs. Left out, an arrow.',
    differs: {
      vue: { name: '#icon', type: 'slot' },
      svelte: { type: 'Snippet' },
      angular: {
        name: '[lgIcon]',
        type: 'attribute',
        description: 'Marks the child that is the icon before the action runs. Left out, an arrow.',
      },
    },
  },
  {
    name: 'sweep',
    type: 'boolean | { change, from, colors, tune }',
    default: 'false',
    description:
      'Turn the page on a success, behind a wave of colour. `change` is what puts the new page in; the others are options of [Sweep](sweep).',
  },
  {
    name: 'material',
    type: "'clear' | 'tinted'",
    default: "'clear'",
    description:
      "Clear glass bends the backdrop. Tinted glass is made of the button's own background colour (give it a class) and needs no backdrop.",
  },
  {
    name: 'backdrop',
    type: 'image, canvas, a ref to one, or string',
    description:
      'What the glass draws from, on the webgl2 tier. A string is a CSS selector: the glass draws what the page holds behind it, inside the closest ancestor that matches.',
  },
  {
    name: 'tint',
    type: 'number',
    default: '0.6',
    description: "How much of the glass's own colour covers the backdrop: 0 is clear, 1 opaque.",
  },
  {
    name: 'refraction',
    type: 'number',
    description: "How far the very edge reads into the glass, in CSS pixels. Default: Liquid Glass UI's own.",
  },
  {
    name: 'bevel',
    type: 'number',
    default: '48',
    description: 'The svg tier alone: how wide the band along the rim is that bends, in CSS pixels.',
  },
  {
    name: 'pull',
    type: 'boolean',
    default: 'false',
    description: 'Hold and drag: the button follows the pointer a little way and swings back when let go.',
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    native: true,
    description: '`submit` makes it the button of the form around it.',
  },
  ...elementRows('button', 'HTMLButtonElement', 'button', '`disabled`, `form`, `name`'),
]
