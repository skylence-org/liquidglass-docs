// The rows of the Slide to Confirm page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

const LABEL = { name: 'label' }

export const SLIDE_TO_CONFIRM_PROPS: PropRow[] = [
  {
    name: 'children',
    type: 'string',
    description: 'The instruction in the track, as text. It is also the name of the control. Required.',
    differs: { vue: { name: '#default', type: 'slot, text alone' }, svelte: LABEL, angular: LABEL },
  },
  {
    name: 'onConfirm',
    type: '() => unknown',
    description:
      'What it runs at the end of the track. Return a promise, and the track waits until it settles. Required.',
    differs: { angular: { name: 'confirm' } },
  },
  {
    name: 'onConfirmError',
    type: '(error: unknown) => void',
    description: 'Called with the error when the action throws or its promise rejects.',
  },
  { name: 'pendingLabel', type: 'string', description: 'What the track says while the action runs.' },
  { name: 'successLabel', type: 'string', description: 'What it says once the action is done.' },
  {
    name: 'errorLabel',
    type: 'string',
    description: 'What takes the place of the instruction after a failure, until the next slide.',
  },
  {
    name: 'threshold',
    type: 'number',
    default: '0.9',
    description: 'How much of the track the thumb must have passed for letting go to confirm, from 0 to 1.',
  },
  {
    name: 'resetAfter',
    type: 'number',
    default: '0',
    description: 'How long a success stays before the track opens again, in ms. `0` is for good.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg' | 'xl'",
    default: "'md'",
    description: 'The track is 40, 48, 56 or 96 px high. It is as wide as what it stands in.',
  },
  {
    name: 'hint',
    type: 'boolean',
    default: 'true',
    description: 'A nudge of the thumb every few seconds, until it has been touched.',
  },
  {
    name: 'shimmer',
    type: 'boolean',
    default: 'true',
    description: 'A band of light that crosses the instruction again and again.',
  },
  {
    name: 'icon',
    type: 'ReactNode',
    description: 'The icon in the thumb. Left out, an arrowhead that turns into the check.',
    differs: {
      vue: { name: '#icon', type: 'slot' },
      svelte: { type: 'Snippet' },
      solid: { type: 'JSX.Element' },
      angular: { type: 'TemplateRef' },
    },
  },
  {
    name: 'color',
    type: 'string',
    default: "'#3291FF'",
    description: 'The colour behind the thumb and of the success.',
  },
  { name: 'ink', type: 'string', default: "'white'", description: 'The text and the icon on that colour.' },
  {
    name: 'fill',
    type: 'boolean',
    default: 'true',
    description: 'Whether the thumb pulls the colour along behind it. Off, only the success has it.',
  },
  {
    name: 'mirror',
    type: 'boolean',
    default: 'false',
    description: 'Whether the rim of the thumb mirrors the colours around the track while it is held.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    default: 'false',
    description: 'Takes the track out of use. It cannot get the focus either.',
  },
  { name: 'tier', type: "'css' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  ...elementRows('div', 'HTMLDivElement', 'track', '`id`', ['vue', 'svelte', 'solid']),
]
