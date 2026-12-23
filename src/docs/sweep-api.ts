// The rows of the Sweep page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'

export const SWEEP_OPTIONS: PropRow[] = [
  {
    name: 'work',
    type: 'Promise<unknown>',
    description: 'What the wave waits for. When it rejects, nothing turns and `change` is not called.',
  },
  {
    name: 'change',
    type: '() => unknown',
    description: 'Puts the new page in. It runs once, and a promise it returns is waited for, 200 ms at most.',
  },
  {
    name: 'from',
    type: "'top' | 'bottom' | 'left' | 'right' | 'center'",
    default: "'top'",
    description: 'The side the wave comes from, or `center` for a ring that opens from `at`.',
  },
  {
    name: 'colors',
    type: 'string[] | null',
    default: 'null',
    description: 'Four hex colours: deep, vivid, light, pale. `null` is the palette of the library.',
  },
  {
    name: 'tune',
    type: 'Partial<SweepNumbers>',
    description:
      "Other numbers for this sweep alone, over those in `SWEEP`. `{ look: 'band' }` draws a band in place of the wave.",
  },
  {
    name: 'at',
    type: '{ x: number; y: number }',
    description: 'The point the wave comes from, in px of the viewport. From `sweepFrom`, as are the four below.',
  },
  {
    name: 'keep',
    type: 'Element',
    description: 'The element that was pressed. It stays as it is while the page leans in around it.',
  },
  {
    name: 'under',
    type: 'Element | null',
    default: 'keep',
    description: 'What a ring comes out from under. `null` lets the ring cross it.',
  },
  {
    name: 'span',
    type: 'number',
    description: 'How far the lean reaches, in px. Left out, the shorter side of the screen.',
  },
  {
    name: 'above',
    type: 'number',
    description: 'A line the lean stays below, in px from the top of the viewport.',
  },
]
