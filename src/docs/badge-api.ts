// The rows of the Badge page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'

const NAME = { name: 'aria-label' }

export const BADGE_PROPS: PropRow[] = [
  {
    name: 'variant',
    type: "'label' | 'count' | 'dot'",
    description: 'What it shows. Left out, it follows what you give it: a `count`, else a label, else it is a dot.',
  },
  {
    name: 'children',
    type: 'string',
    description: 'The label.',
    differs: { vue: { name: '#default', type: 'slot, text alone' }, svelte: null, angular: null },
  },
  { name: 'label', type: 'string', description: 'The label, as a prop.' },
  { name: 'count', type: 'number', description: 'The number.' },
  { name: 'max', type: 'number', default: '99', description: 'The most a count shows. Over it, `99+`.' },
  { name: 'hideZero', type: 'boolean', default: 'false', description: 'Hide the badge while the count is 0.' },
  {
    name: 'color',
    type: 'string',
    default: "'#3291FF'",
    description: 'The colour of the badge: a hex, `rgb()` or named colour, or a CSS variable.',
  },
  {
    name: 'tint',
    type: 'number',
    default: '0.82',
    description: 'How much of its colour covers the badge, from 0 to 1.',
  },
  { name: 'speed', type: 'number', default: '0.4', description: 'How fast a label flows, in loops per second.' },
  {
    name: 'dotColor',
    type: 'string',
    description: "The mark between two repeats of the label. Left out, it has the text's colour.",
  },
  {
    name: 'ariaLabel',
    type: 'string',
    description: 'What a screen reader says in place of the text: `3 unread messages` for a 3.',
    differs: { svelte: NAME, solid: NAME, angular: NAME },
  },
  {
    name: 'announce',
    type: 'boolean',
    default: 'false',
    description: 'Have a screen reader say the text when it changes.',
  },
  {
    name: 'tier',
    type: "'webgl2' | 'svg' | 'css'",
    default: "'webgl2'",
    description: 'The highest tier to use. `css` keeps the plain pill that `glass.css` draws.',
  },
  ...elementRows('span', 'HTMLSpanElement', 'badge', '`id`, `title`'),
]
