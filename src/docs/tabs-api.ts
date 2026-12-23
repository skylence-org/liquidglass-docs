// The rows of the Tabs page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows, refRow } from './control-api.ts'

export const TABS_PROPS: PropRow[] = [
  { name: 'options', type: 'GlassTabOption[]', description: 'The tabs, in order. Required.' },
  {
    name: 'value',
    type: 'string | null',
    twoWay: true,
    description: 'The chosen tab, when you keep the state. `null` is none.',
  },
  {
    name: 'defaultValue',
    type: 'string | null',
    description:
      'The tab chosen at the start, when the tabs keep their own state. Left out, the first one that is not disabled.',
  },
  {
    name: 'onValueChange',
    type: '(value: string) => void',
    description: 'The value of the tab, each time the user chooses one.',
  },
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    description:
      'Which arrow keys move: left and right, or up and down. Left out, it follows how the tabs lie on the page.',
  },
  {
    name: 'activation',
    type: "'automatic' | 'manual'",
    default: "'automatic'",
    description: 'Whether the arrow keys choose a tab at once, or only move to it, for Enter or Space to choose.',
  },
  {
    name: 'name',
    type: 'string',
    description: 'Submits the value under this name with the form around the tabs.',
  },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The tabs are 28, 32 or 40 px high.' },
  {
    name: 'tier',
    type: "'webgl2' | 'css'",
    default: "'webgl2'",
    description: 'The highest tier to use. `css` keeps the plain tabs that `glass.css` draws.',
  },
  {
    name: 'icon',
    type: 'slot',
    only: ['vue', 'svelte'],
    description: 'Draws the icon before a label. It is given the option.',
    differs: { vue: { name: '#icon' }, svelte: { type: 'Snippet<[GlassTabOption]>' } },
  },
  {
    name: 'label',
    type: 'slot',
    only: ['vue', 'svelte'],
    description: 'Draws a label that is more than text. It is given the option.',
    differs: { vue: { name: '#label' }, svelte: { type: 'Snippet<[GlassTabOption]>' } },
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'The panels: one `GlassTabPanel` per tab. They come after the list of tabs in the page.',
    differs: { vue: { name: '#default', type: 'slot' }, svelte: { type: 'Snippet' }, angular: null },
  },
  ...elementRows('div', 'HTMLDivElement', 'tab list', '`id`, `aria-label`', ['react', 'svelte', 'solid']),
]

export const TAB_OPTION: PropRow[] = [
  { name: 'value', type: 'string', description: 'What `value` and `onValueChange` carry, and which panel it opens.' },
  {
    name: 'label',
    type: 'ReactNode',
    description: 'The text on the tab.',
    differs: { vue: { type: 'string' }, svelte: { type: 'string' } },
  },
  {
    name: 'icon',
    type: 'ReactNode',
    only: ['react', 'solid', 'angular'],
    description: 'An icon before the label.',
    differs: { angular: { type: 'TemplateRef' } },
  },
  { name: 'disabled', type: 'boolean', description: 'A tab that cannot be chosen, and that the arrow keys skip.' },
  { name: 'aria-label', type: 'string', description: 'The name of a tab that shows only an icon.' },
]

export const TAB_PANEL_PROPS: PropRow[] = [
  { name: 'value', type: 'string', description: 'The value of the tab it belongs to. Required.' },
  {
    name: 'tabs',
    type: 'GlassTabs',
    only: ['angular'],
    description: 'The tabs it belongs to, through a template reference: `#range` on the tabs, `[tabs]="range"` here.',
  },
  refRow('div', 'HTMLDivElement', 'panel', ['react', 'vue', 'solid']),
  { name: '…rest', type: 'div attributes', description: 'Passed to the `<div>`: its class, its events and the rest.' },
]
