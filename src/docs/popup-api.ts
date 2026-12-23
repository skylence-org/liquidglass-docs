// What the parts of a popover, a menu and a dialog share.

import type { PropRow } from './api.ts'

/** Why it opens or closes. A page can be put away and kept in Vue and Angular alone. */
const reasons = (close: string): string =>
  `\`reason\` is \`'trigger'\`, \`'escape'\`, \`'outside'\` or \`'close'\` (${close})`

/** The state of what opens; `close` is what closes it from the inside. */
export const openRows = (what: string, close: string): PropRow[] => [
  { name: 'open', type: 'boolean', twoWay: true, description: 'Whether it is open, when you keep the state.' },
  {
    name: 'defaultOpen',
    type: 'boolean',
    default: 'false',
    description: `Whether it starts open, when the ${what} keeps its own state.`,
  },
  {
    name: 'onOpenChange',
    type: '(open, { reason }) => void',
    description: `It wants to open or close. ${reasons(close)}.`,
    differs: {
      vue: {
        description: `It wants to open or close. ${reasons(close)}, or \`'hidden'\` when \`KeepAlive\` puts its page away.`,
      },
      angular: { type: 'boolean', description: 'It wants to open or close.' },
    },
  },
  {
    name: '(openChangeDetails)',
    type: '{ open, reason }',
    only: ['angular'],
    description: `The same, and why. ${reasons(close)}, or \`'hidden'\` when the router puts its page away and keeps it.`,
  },
]

export const TEMPO_ROW: PropRow = {
  name: 'tempo',
  type: "'default' | 'quick'",
  description: "Its own tempo, over the page's (`setGlassTempo`). `quick` opens it in 250 ms and not in 400.",
}

export const CHILDREN_ROW: PropRow = {
  name: 'children',
  type: 'ReactNode',
  description: 'The trigger and the content.',
  differs: { vue: { name: '#default', type: 'slot' }, svelte: { type: 'Snippet' }, angular: null },
}

export const TRIGGER_PROPS: PropRow[] = [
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

/** What closes the pane, and the glass it is made of. */
const PANE_ROWS: PropRow[] = [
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
    description: 'Whether it asks to close at a press outside it, and when the focus goes elsewhere.',
  },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description:
      'A picture of the page behind it. The glass is drawn from it, on the webgl2 tier; without it `glass.css` frosts the page itself.',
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
    description: 'Fine-tuning of the glass, merged over its own; `dark` holds the values of dark glass.',
  },
  {
    name: 'live',
    type: 'boolean',
    default: 'false',
    description: 'Read the backdrop again on every frame, for a canvas that changes.',
  },
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
]

/** Where the content opens, and what it is. */
export const contentRows = (align: string, gap: string): PropRow[] => [
  {
    name: 'side',
    type: "'top' | 'right' | 'bottom' | 'left'",
    default: "'bottom'",
    description: 'The side of the button it opens on. It takes the other side where there is no room.',
  },
  {
    name: 'align',
    type: "'start' | 'center' | 'end'",
    default: align,
    description: 'What it lines up with along that side: the start, the middle or the end of the button.',
  },
  { name: 'sideOffset', type: 'number', default: gap, description: 'The gap to the button, in px.' },
  { name: 'alignOffset', type: 'number', default: '0', description: 'How far it is shifted along that side, in px.' },
  ...PANE_ROWS,
]

/** Lying over the button: a prop of the popover's content, and of the root of a menu. */
export const OVER_ROW: PropRow = {
  name: 'over',
  type: "'edge' | 'center'",
  description: 'Open over the button and not beside it: from its edge, or around its middle.',
}
