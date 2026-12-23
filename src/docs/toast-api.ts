// The rows of the Toast page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'

export const TOASTER_PROPS: PropRow[] = [
  { name: 'side', type: "'top' | 'bottom'", default: "'top'", description: 'The edge of the screen it stands on.' },
  { name: 'align', type: "'start' | 'center' | 'end'", default: "'end'", description: 'Where along that edge.' },
  { name: 'offset', type: 'number', default: '16', description: 'How far it keeps from the edges, in px.' },
  {
    name: 'maxVisible',
    type: 'number',
    default: '3',
    description: 'How many toasts show at once. The others wait for room.',
  },
  { name: 'duration', type: 'number', default: '5000', description: 'How long a toast stays, in ms.' },
  {
    name: 'expanded',
    type: 'boolean',
    twoWay: true,
    description: 'Whether the pile is open as a list, when you keep the state.',
  },
  {
    name: 'defaultExpanded',
    type: 'boolean',
    default: 'false',
    description: 'Whether it starts as an open list, when the toaster keeps its own state.',
  },
  {
    name: 'onExpandedChange',
    type: '(expanded: boolean) => void',
    description: 'The new state, each time the user opens or folds the list.',
  },
  { name: 'title', type: 'string', description: 'A name at the start of the open list.' },
  {
    name: 'labels',
    type: '{ close, less, clear, region }',
    description:
      "The toaster's own words, in the language of your page. Left out: `Close`, `Show less`, `Clear` and `Notifications`.",
  },
  {
    name: 'shortcut',
    type: 'string | null',
    default: "'F6'",
    description: 'The key that moves the focus to the toasts. `null` is none.',
  },
  {
    name: 'gather',
    type: 'boolean',
    default: 'true',
    description: 'Whether the page leans in towards a toast as it comes. It needs WebGL2.',
  },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description:
      'What lies under the toasts. With it they are drawn on the webgl2 tier; without it `glass.css` frosts what is behind them.',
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
    description: "Fine-tuning of the glass, merged over the toast's own; `dark` holds the values of dark glass.",
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  {
    name: 'container',
    type: 'HTMLElement',
    default: 'document.body',
    description: 'Where the toasts go in the page. It is read once, at the start.',
  },
]

export const TOAST_OPTIONS: PropRow[] = [
  { name: 'title', type: 'string', description: 'The first line. A plain string in place of the options is a title.' },
  { name: 'description', type: 'string', description: 'A quieter line under it.' },
  {
    name: 'type',
    type: "'default' | 'success' | 'info' | 'warning' | 'error' | 'loading'",
    default: "'default'",
    description: 'Its icon, and how it is read out. `toast.success()` and the others fill it in.',
  },
  {
    name: 'duration',
    type: 'number',
    description:
      "How long it stays, in ms. `0` is until it is closed. Left out, the toaster's; a `loading` toast stays.",
  },
  {
    name: 'action',
    type: '{ label, onAction }',
    description: 'A button after the text. The toast closes when it is pressed.',
  },
  {
    name: 'onClose',
    type: '(reason) => void',
    description: "Called once as it goes, with `'timeout'`, `'dismiss'`, `'swipe'`, `'action'` or `'cleared'`.",
  },
  { name: 'id', type: 'string', description: 'Its name. A toast with a name that is on the screen changes that one.' },
]
