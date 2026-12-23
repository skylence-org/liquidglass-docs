// The rows that components have in common: the press, the input inside, the element a component is, the field's glass.

import type { PropRow } from './api.ts'
import type { FrameworkId } from './frameworks.ts'

export const NATIVE =
  '`id`, `name`, `disabled`, `required`, `title`, `tabindex`, `aria-label`, `aria-labelledby`, `aria-describedby` and `aria-invalid`'

export const STYLE = {
  vue: { type: 'StyleValue' },
  svelte: { type: 'string' },
  solid: { type: 'JSX.CSSProperties' },
  angular: { type: 'string' },
} as const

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

/** The ref of the `<input>` inside. */
export const INPUT_REF: PropRow = {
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
}

/** What the outside takes, the input's ref, and what goes on to the input. `more` names what goes there besides. */
export const inputRows = (outside: string, more = ''): PropRow[] => [
  { name: 'className', type: 'string', description: `The class of ${outside}. The input inside it cannot be seen.` },
  { name: 'style', type: 'CSSProperties', description: `The style of ${outside}.`, differs: STYLE },
  INPUT_REF,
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

/** The ref of a component that is one element (`tag`, of the type `node`). `what` names it, `only` who has a ref of it. */
export const refRow = (
  tag: string,
  node: string,
  what: string,
  only: FrameworkId[] = ['react', 'vue', 'svelte', 'solid'],
): PropRow => ({
  name: 'ref',
  type: `Ref<${node}>`,
  description: `The ${what}, a \`<${tag}>\`.`,
  only,
  differs: {
    vue: { type: 'template ref', description: `The component, which has the \`<${tag}>\` as \`$el\`.` },
    svelte: { type: `${node} | null`, description: `The \`<${tag}>\`: \`bind:ref\`.` },
    angular: null,
  },
})

/** What such a component hands on to its element. `such` names some attributes. */
export const elementRows = (tag: string, node: string, what: string, such: string, only?: FrameworkId[]): PropRow[] => [
  { name: 'className', type: 'string', description: `The class of the ${what}.` },
  { name: 'style', type: 'CSSProperties', description: `The style of the ${what}.`, differs: STYLE },
  refRow(tag, node, what, only),
  {
    name: '…rest',
    type: `${tag} attributes`,
    description: `Passed to the \`<${tag}>\`: ${such}, its events and the rest.`,
  },
]

/** The glass of a field: Input and Search. */
export const FIELD_ROWS: PropRow[] = [
  {
    name: 'tint',
    type: 'number',
    default: '0.74',
    description: "How much of the glass's own colour covers the backdrop: 0 is clear, 1 opaque.",
  },
  {
    name: 'blur',
    type: 'number',
    default: '3.5',
    description: 'How much the backdrop is frosted, in px like CSS `blur()`. `0` shows it sharp.',
  },
  {
    name: 'optics',
    type: 'GlassOptics',
    description: "Fine-tuning of the glass, merged over the field's own; `dark` holds the values of dark glass.",
  },
]
