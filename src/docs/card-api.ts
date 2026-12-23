// The rows of the Card page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'

export const CARD_PROPS: PropRow[] = [
  {
    name: 'material',
    type: "'clear' | 'tinted'",
    default: "'clear'",
    description:
      "Clear glass frosts and bends the `backdrop`. Tinted glass is made of the card's own background colour (give it a class) and needs no backdrop.",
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
    default: '0.85 / 0.62',
    description:
      "Clear glass: how much of the glass's own colour covers the backdrop, from 0 to 1. The default is white at 0.85 on a light page and a dark grey at 0.62 on a dark one; a value of yours applies to both.",
  },
  {
    name: 'blur',
    type: 'number',
    default: '3',
    description: 'Clear glass: how much the backdrop is frosted, in px like CSS `blur()`. `0` shows it sharp.',
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes behind the card.',
  },
  {
    name: 'optics',
    type: 'GlassOptics',
    description:
      "Fine-tuning of the glass: tint colour, the lines along the rim, frost mix, bend and saturation. Merged over the card's own; `dark` holds the values of dark glass.",
  },
  {
    name: 'tier',
    type: "'css' | 'svg' | 'webgl2'",
    default: "'webgl2'",
    description: 'The highest tier to use.',
  },
  {
    name: 'ref',
    type: 'Ref<HTMLDivElement>',
    description: 'The `<div>`.',
    differs: {
      vue: { type: 'template ref', description: 'The component, which has the `<div>` as `$el`.' },
      svelte: { type: 'HTMLDivElement | null', description: 'The `<div>`: `bind:ref`.' },
      angular: null,
    },
  },
  {
    name: '…rest',
    type: 'div attributes',
    description: 'Passed to the `<div>`: `role`, `aria-label`, its class, its events and the rest.',
  },
]
