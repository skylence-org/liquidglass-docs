// The rows of the Select page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'

export const SELECT_PROPS: PropRow[] = [
  {
    name: 'label',
    type: 'ReactNode',
    description: 'The name of the select, above its button. Required.',
    differs: {
      vue: { type: "string, or slot '#label'" },
      svelte: { type: 'string | Snippet' },
      solid: { type: 'JSX.Element' },
      angular: { type: 'string | TemplateRef' },
    },
  },
  {
    name: 'options',
    type: '(GlassSelectOption | GlassSelectGroup)[]',
    description: 'The options, or groups of them. Both are below. Required.',
  },
  {
    name: 'value',
    type: 'string',
    twoWay: true,
    description: 'The value picked, when you keep the state. An empty string is none.',
  },
  {
    name: 'defaultValue',
    type: 'string',
    description: 'The value picked at the start, when the select keeps its own state.',
  },
  {
    name: 'onValueChange',
    type: '(value: string) => void',
    description: 'The new value, each time the user picks another.',
  },
  { name: 'placeholder', type: 'string', description: 'What the button says while nothing is picked.' },
  {
    name: 'search',
    type: 'string',
    description: 'Puts a search field over the list. This text is its placeholder and its name for a screen reader.',
  },
  {
    name: 'empty',
    type: 'string',
    default: "'No results'",
    description: 'What the list says when nothing matches the search.',
  },
  {
    name: 'status',
    type: '(results: number) => string',
    description:
      'What a screen reader hears of the search, given how many options match. Left out: `empty`, `1 result`, `2 results`.',
  },
  {
    name: 'name',
    type: 'string',
    description: 'The name the value has in a form.',
  },
  {
    name: 'required',
    type: 'boolean',
    default: 'false',
    description: 'Whether the form around it needs a value before it is sent.',
  },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Takes the whole select out of use.' },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    description: 'The list opened or closed.',
  },
  { name: 'sideOffset', type: 'number', default: '12', description: 'The gap between the button and the list, in px.' },
  {
    name: 'backdrop',
    type: 'image, canvas, or a ref to one',
    description: 'What lies under the button and the list. Both are drawn from it, on the webgl2 tier.',
  },
  {
    name: 'tint',
    type: 'number',
    default: '0.6',
    description: "How much of the list's own colour covers what is behind it: 0 is clear, 1 opaque.",
  },
  {
    name: 'blur',
    type: 'number',
    default: '10.25',
    description: 'How much the list frosts what is behind it, in px like CSS `blur()`.',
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
    description: "The list's own tempo, over the page's (`setGlassTempo`). `quick` opens it in 250 ms and not in 400.",
  },
  {
    name: 'className',
    type: 'string',
    only: ['react', 'solid'],
    description: 'The class of the element around the label and the button.',
  },
  {
    name: 'classList',
    type: 'Record<string, boolean>',
    only: ['solid'],
    description: 'Classes of that element, each with whether it is on.',
  },
  { name: 'style', type: 'JSX.CSSProperties', only: ['solid'], description: 'The style of that element.' },
  {
    name: 'ref',
    type: 'Ref<HTMLSelectElement>',
    only: ['react', 'svelte', 'solid'],
    description: 'The native `<select>`.',
  },
]

export const SELECT_OPTION: PropRow[] = [
  {
    name: 'value',
    type: 'string',
    description: 'What the form sends, and what you hear when it is picked. An empty string means nothing is picked.',
  },
  { name: 'label', type: 'string', description: 'Its text. An icon or other markup does not show.' },
  { name: 'disabled', type: 'boolean', description: 'It stays in the list and cannot be picked.' },
  {
    name: 'group',
    type: 'string',
    description: 'The heading it stands under. Options with the same one are brought together.',
  },
]

export const SELECT_GROUP: PropRow[] = [
  { name: 'label', type: 'string', description: 'The heading over the options.' },
  { name: 'options', type: 'GlassSelectOption[]', description: 'What stands under it.' },
  { name: 'disabled', type: 'boolean', description: 'None of them can be picked.' },
]
