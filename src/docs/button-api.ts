// The rows of the Button page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'

export const BUTTON_PROPS: PropRow[] = [
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg' | 'xl'",
    default: "'md'",
    description: 'Height 32, 40, 48 or 64 px.',
  },
  {
    name: 'material',
    type: "'clear' | 'tinted'",
    default: "'clear'",
    description:
      "Clear glass bends the `backdrop`. Tinted glass is made of the button's own background colour (give it a class) and needs no backdrop.",
  },
  {
    name: 'icon',
    type: 'ReactNode',
    description: 'An icon element, beside the label.',
    differs: {
      vue: { name: '#icon', type: 'slot' },
      svelte: { type: 'Snippet' },
      angular: {
        name: '[lgIcon]',
        type: 'attribute',
        description: 'Marks the child that is the icon, beside the label.',
      },
    },
  },
  {
    name: 'iconPosition',
    type: "'start' | 'end'",
    default: "'end'",
    description: 'Which side of the label the icon is on.',
  },
  {
    name: 'backdrop',
    type: 'image, canvas, a ref to one, or string',
    description:
      'What the glass draws from, on the webgl2 tier. A string is a CSS selector: the glass draws what the page holds behind it, inside the closest ancestor that matches.',
  },
  {
    name: 'interactive',
    type: 'boolean',
    default: 'true',
    description: 'Swell under the mouse, grow and light up under a press.',
  },
  {
    name: 'tint',
    type: 'number',
    default: '0.6',
    description: "How much of the glass's own colour covers the backdrop: 0 is clear, 1 opaque.",
  },
  {
    name: 'pull',
    type: 'boolean',
    default: 'true',
    description:
      'Hold and drag: the button follows the pointer a little way, stretched, and swings back when let go. With `interactive` off there is no pull.',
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
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  {
    name: 'tier',
    type: "'css' | 'svg' | 'webgl2'",
    default: "'webgl2'",
    description: 'The highest tier to use.',
  },
  {
    name: 'tempo',
    type: "'default' | 'quick'",
    description:
      "The button's own tempo, over the page's (`setGlassTempo`). It is marked on the button as `data-glass-tempo`, for what changes inside it.",
  },
  {
    name: 'ref',
    type: 'Ref<HTMLButtonElement>',
    description: 'The `<button>`.',
    differs: {
      vue: { type: 'template ref', description: 'The component, which has the `<button>` as `$el`.' },
      svelte: { type: 'HTMLButtonElement | null', description: 'The `<button>`: `bind:ref`.' },
      angular: null,
    },
  },
  {
    name: '…rest',
    type: 'button attributes',
    description: 'Passed to the `<button>`: `disabled`, `type`, `aria-label`, its class, its events and the rest.',
  },
]
