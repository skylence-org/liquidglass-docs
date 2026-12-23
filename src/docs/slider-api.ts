// The rows of the Slider page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { inputRows, PRESS_ROWS } from './control-api.ts'

export const SLIDER_PROPS: PropRow[] = [
  { name: 'value', type: 'number', twoWay: true, description: 'The value, when you keep the state.' },
  {
    name: 'defaultValue',
    type: 'number',
    description: 'The value it starts at, when the slider keeps its own state. Left out, the middle of the range.',
  },
  {
    name: 'onValueChange',
    type: '(value: number) => void',
    description: 'The new value, at every move and not only at the end of a drag.',
  },
  { name: 'min', type: 'number', native: true, default: '0', description: 'The lowest value. It can be negative.' },
  { name: 'max', type: 'number', native: true, default: '100', description: 'The highest value.' },
  {
    name: 'step',
    native: true,
    type: 'number',
    default: '1',
    description: "The distance between two values, counted from `min`. `'any'` takes every value.",
  },
  { name: 'label', type: 'ReactNode', description: 'A label above the track, tied to the input.' },
  {
    name: 'showValue',
    type: 'boolean',
    default: 'false',
    description: 'Shows the value above the track. Its digits roll to each new one.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg' | 'xl'",
    default: "'md'",
    description: 'The track is 8, 12, 18 or 26 px high.',
  },
  {
    name: 'color',
    type: 'string',
    default: "'#3291FF'",
    description: 'The filled part of the track: a hex, `rgb()` or named colour.',
  },
  {
    name: 'restFrost',
    type: 'number',
    default: '1',
    description: 'The thumb at rest: 1 is a white pill, 0 is clear glass. Held, it is always clear.',
  },
  {
    name: 'lensScale',
    type: 'number',
    default: '1',
    description: 'How large the thumb gets while it is held. The least, 0.57, is as tall as the thumb at rest.',
  },
  {
    name: 'refraction',
    type: 'number',
    default: '37',
    description: 'How far the edge of the held thumb bends the track, in 1/32 of the track height.',
  },
  ...PRESS_ROWS,
  ...inputRows('the whole slider: label, value and track'),
]
