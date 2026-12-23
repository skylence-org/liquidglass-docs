// The rows that the controls (Switch, Slider, Checkbox) have in common.

import type { PropRow } from './api.ts'

const NATIVE =
  '`id`, `name`, `disabled`, `required`, `title`, `tabindex`, `aria-label`, `aria-labelledby`, `aria-describedby` and `aria-invalid`'

export const PRESS_ROWS: PropRow[] = [
  {
    name: 'pressSpeed',
    type: 'number',
    default: '16',
    description: 'How fast the glass swells under a press, in rad/s. A larger number is quicker.',
  },
  {
    name: 'pressBounce',
    type: 'number',
    default: '0.4',
    description: 'How far the swelling overshoots before it settles: 0 is not at all, 1 the most.',
  },
  {
    name: 'tier',
    type: "'webgl2' | 'css'",
    default: "'webgl2'",
    description: 'The highest tier to use. `css` keeps the plain control that `glass.css` draws.',
  },
]

/** What the outside takes, the input's ref, and what goes on to the input. `more` names what goes there besides. */
export const inputRows = (outside: string, more = ''): PropRow[] => [
  { name: 'className', type: 'string', description: `The class of ${outside}. The input inside it cannot be seen.` },
  { name: 'style', type: 'CSSProperties', description: `The style of ${outside}.`, differs: { ...STYLE } },
  {
    name: 'ref',
    type: 'Ref<HTMLInputElement>',
    description: 'The input.',
    differs: {
      vue: { type: 'template ref', description: 'The component, which has the input as `input`.' },
      svelte: { type: 'HTMLInputElement | null', description: 'The input: `bind:ref`.' },
      angular: {
        name: 'nativeInput',
        type: 'Signal<ElementRef>',
        description: 'The input, to read from the component.',
      },
    },
  },
  {
    name: '…rest',
    type: 'input attributes',
    description: `Passed to the \`<input>\`: ${more}\`id\`, \`name\`, \`disabled\`, \`aria-label\` and the rest.`,
    differs: {
      angular: {
        type: 'inputs',
        description: `Passed to the \`<input>\`: ${more}${NATIVE}. Any other attribute goes in \`inputAttributes\`, an object.`,
      },
    },
  },
]

const STYLE = {
  vue: { type: 'StyleValue' },
  svelte: { type: 'string' },
  solid: { type: 'JSX.CSSProperties' },
  angular: { type: 'string' },
} as const
