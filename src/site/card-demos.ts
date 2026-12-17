import type { ReactNode } from 'react'

import { CardBasicDemo } from '../docs/demos/card-basic.tsx'
import { CardWidgetsDemo } from '../docs/demos/card-widgets.tsx'

/** The Card page's live examples, by the file they are in. */
export const CARD_DEMOS = {
  'card-basic': CardBasicDemo,
  'card-widgets': CardWidgetsDemo,
} satisfies Record<string, () => ReactNode>
