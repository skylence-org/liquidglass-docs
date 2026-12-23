// The rows of the Accordion page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows, refRow } from './control-api.ts'

export const ACCORDION_PROPS: PropRow[] = [
  {
    name: 'variant',
    type: "'pills' | 'tiles'",
    default: "'pills'",
    description: 'Pills that each grow into a card, or a block of tiles that part to let one open.',
  },
  { name: 'multiple', type: 'boolean', default: 'false', description: 'Whether more than one item can be open.' },
  {
    name: 'collapsible',
    type: 'boolean',
    default: 'true',
    description: 'Whether the open item can be closed. Off, one stays open.',
  },
  {
    name: 'value',
    type: 'string[]',
    twoWay: true,
    description: 'The open items, when you keep the state. It is a list for one item too.',
  },
  {
    name: 'defaultValue',
    type: 'string[]',
    default: '[]',
    description: 'The items open at the start, when the accordion keeps its own state.',
  },
  {
    name: 'onValueChange',
    type: '(value: string[]) => void',
    description: 'The items that should be open now, at every press, key or step that asks for a change.',
  },
  {
    name: 'bounce',
    type: 'boolean',
    default: 'true',
    description: 'Tiles alone: whether a tile opens a little too far before it settles.',
  },
  {
    name: 'tempo',
    type: "'default' | 'quick'",
    description:
      "The accordion's own tempo, over the page's (`setGlassTempo`). `quick` opens a pill in 300 ms and a tile in 250.",
  },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description: 'What lies under the items. The glass is drawn from it, on the webgl2 tier.',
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
    description: "Fine-tuning of the glass, merged over the accordion's own; `dark` holds the values of dark glass.",
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  ...elementRows('div', 'HTMLDivElement', 'accordion', '`id`'),
]

export const ACCORDION_ITEM_PROPS: PropRow[] = [
  {
    name: 'value',
    type: 'string',
    description: 'The name of the item in `value` and `defaultValue`. Left out, it gets one of its own.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    default: 'false',
    description: 'An item that cannot be opened, and that the keys skip.',
  },
  refRow('div', 'HTMLDivElement', 'item', ['react', 'vue', 'solid']),
  { name: '…rest', type: 'div attributes', description: 'Passed to the `<div>`: its class, its events and the rest.' },
]
