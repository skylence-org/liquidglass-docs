// The rows of the Search page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows, FIELD_ROWS } from './control-api.ts'

export const SEARCH_PROPS: PropRow[] = [
  { name: 'layers', type: 'GlassSearchLayer[]', description: 'What it looks in. Required.' },
  { name: 'label', type: 'string', description: 'The name of the field for a screen reader. Required.' },
  { name: 'placeholder', type: 'string', description: 'The text shown while the field is empty.' },
  {
    name: 'onAction',
    type: '(item, layer) => unknown',
    description:
      'Runs when a result is chosen. Return a promise and the field empties once it has settled; when it rejects, the text stays.',
    differs: { angular: { name: 'action', type: '(item, layer) => unknown' } },
  },
  { name: 'query', type: 'string', twoWay: true, description: 'The text, when you keep it.' },
  { name: 'defaultQuery', type: 'string', default: "''", description: 'The text it starts with.' },
  { name: 'onQueryChange', type: '(query: string) => void', description: 'The new text, at every edit.' },
  {
    name: 'layer',
    type: 'string | null',
    twoWay: true,
    description: 'The one layer it looks in, when you keep it. `null` is all of them.',
  },
  { name: 'defaultLayer', type: 'string | null', default: 'null', description: 'The layer it starts in.' },
  {
    name: 'onLayerChange',
    type: '(layer: string | null) => void',
    description: 'The new layer, each time the user picks or leaves one.',
  },
  {
    name: 'empty',
    type: 'ReactNode',
    default: "'No results'",
    description: 'What the list shows when nothing matches.',
  },
  {
    name: 'status',
    type: '(results: number) => string',
    description:
      'What a screen reader is told of the number of results, 0 too. Left out: `No results`, `1 result`, `2 results`.',
  },
  { name: 'limit', type: 'number', default: '50', description: 'The most results in the list.' },
  {
    name: 'icon',
    type: 'slot',
    only: ['vue', 'svelte'],
    description:
      'Draws the icon of a layer and of its results. It is given the layer, and the result where there is one.',
    differs: { vue: { name: '#icon' }, svelte: { type: 'Snippet<[layer, item?]>' } },
  },
  {
    name: 'layersAfter',
    type: 'number',
    default: '2000',
    description: 'How long the empty field waits, under the focus or the mouse, before its layers come out, in ms.',
  },
  {
    name: 'arrive',
    type: 'boolean',
    default: 'false',
    description: 'Let the field come in out of a blur when it is first shown.',
  },
  {
    name: 'tempo',
    type: "'default' | 'quick'",
    description: "The field's own tempo, over the page's (`setGlassTempo`). `quick` opens the list in 250 ms.",
  },
  { name: 'name', type: 'string', description: 'The name the text has in a form.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Takes the field out of use.' },
  {
    name: 'backdrop',
    type: 'image, canvas, a ref to one, or string',
    description:
      'What the glass draws from, on the webgl2 tier. A string is a CSS selector: the glass draws what the page holds behind it, inside the closest ancestor that matches.',
  },
  {
    name: 'material',
    type: "'clear' | 'tinted'",
    default: "'clear'",
    description: "Tinted glass is made of the field's own background colour.",
  },
  ...FIELD_ROWS,
  { name: 'tier', type: "'css' | 'svg' | 'webgl2'", default: "'webgl2'", description: 'The highest tier to use.' },
  ...elementRows('div', 'HTMLDivElement', 'field', '`id`'),
]

const ICON = 'A function that makes it, or a component: it stands in several places at once.'

export const SEARCH_LAYER: PropRow[] = [
  { name: 'value', type: 'string', description: 'What `layer` carries.' },
  { name: 'label', type: 'string', description: 'The name of the layer.' },
  {
    name: 'icon',
    type: 'ReactNode',
    only: ['react', 'solid', 'angular'],
    description: 'The icon of the layer and of its results.',
    differs: {
      solid: { type: 'Component', description: `The icon of the layer and of its results. ${ICON}` },
      angular: { type: 'TemplateRef' },
    },
  },
  {
    name: 'items',
    type: 'GlassSearchItem[]',
    description: 'Results you have. The field ranks them as the user types.',
  },
  {
    name: 'search',
    type: '(query, signal) => Promise<GlassSearchItem[]>',
    description: 'Results that take a while. The `signal` fires when the text changes.',
  },
]

export const SEARCH_ITEM: PropRow[] = [
  { name: 'value', type: 'string', description: 'Identifies the result in its layer.' },
  { name: 'label', type: 'string', description: 'The text shown, and what the typing is matched with.' },
  { name: 'description', type: 'string', description: 'A quieter line under the label.' },
  { name: 'keywords', type: 'string[]', description: 'More words that find it.' },
  { name: 'disabled', type: 'boolean', description: 'A result that is shown and cannot be chosen.' },
  {
    name: 'icon',
    type: 'ReactNode',
    only: ['react', 'solid', 'angular'],
    description: "Its own icon, in place of the layer's.",
    differs: { solid: { type: 'Component' }, angular: { type: 'TemplateRef' } },
  },
]
