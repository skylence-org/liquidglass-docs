// The rows of the Button Group page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

export const BUTTON_GROUP_PROPS: PropRow[] = [
  {
    name: 'selection',
    type: "'none' | 'single' | 'multiple'",
    default: "'none'",
    description: 'What the items are: actions, a choice of one, or switches that each go on and off.',
  },
  {
    name: 'value',
    type: 'string[]',
    twoWay: true,
    description: 'The items picked, when you keep the state. It is a list for a choice of one too.',
  },
  {
    name: 'defaultValue',
    type: 'string[]',
    description: 'The items picked at the start, when the group keeps its own state.',
  },
  {
    name: 'onValueChange',
    type: '(value: string[]) => void',
    description: 'The items picked, each time the user changes them.',
  },
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    default: "'horizontal'",
    description: 'Side by side or stacked, and with it which arrow keys move.',
  },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The items are 28, 32 or 40 px high.' },
  {
    name: 'loop',
    type: 'boolean',
    default: 'true',
    description:
      'Whether the arrow keys go on from the last item to the first. In nested groups, set it on the outer one.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    default: 'false',
    description: 'Takes every item out of use. The arrow keys still reach them.',
  },
  {
    name: 'material',
    type: "'tinted' | 'clear'",
    default: "'tinted'",
    description: "Tinted glass is white, or the group's own background colour. Clear glass bends the backdrop.",
  },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description: 'What lies under the group, for clear glass on the webgl2 tier.',
  },
  {
    name: 'tint',
    type: 'number',
    default: '0.6',
    description: "Clear glass: how much of the glass's own colour covers the backdrop, from 0 to 1.",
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
    name: 'interactive',
    type: 'boolean',
    default: 'true',
    description: 'Swell under the mouse, grow and light up under a press.',
  },
  {
    name: 'pull',
    type: 'boolean',
    default: 'true',
    description: 'Hold and drag: the group follows the pointer a little way and swings back when let go.',
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  {
    name: 'tempo',
    type: "'default' | 'quick'",
    description:
      'Marked on the group as `data-glass-tempo`, for what changes inside it. In nested groups, set it on the outer one.',
  },
  {
    name: 'frame',
    type: 'boolean',
    default: 'false',
    only: ['svelte'],
    description:
      'Say that the group only holds other groups. It finds that out in the browser; with this the server writes the same markup.',
  },
  ...elementRows('div', 'HTMLDivElement', 'group', '`id`, `aria-label`'),
]

export const BUTTON_GROUP_ITEM_PROPS: PropRow[] = [
  { name: 'value', type: 'string', description: 'The name of the item in the `value` of the group.' },
  {
    name: 'reveal',
    type: 'string',
    description:
      'The word of an item that is an icon. It comes in beside the icon under the mouse or the focus, and is the name of the item for a screen reader.',
  },
  ...elementRows('button', 'HTMLButtonElement', 'item', '`disabled`, `aria-label`'),
]
