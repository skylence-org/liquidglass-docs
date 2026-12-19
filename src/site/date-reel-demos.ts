import type { ReactNode } from 'react'

import { DateReelBasicDemo } from '../docs/demos/date-reel-basic.tsx'
import { DateReelControlledDemo } from '../docs/demos/date-reel-controlled.tsx'
import { DateReelFormDemo } from '../docs/demos/date-reel-form.tsx'
import { DateReelLimitsDemo } from '../docs/demos/date-reel-limits.tsx'
import { DateReelLocaleDemo } from '../docs/demos/date-reel-locale.tsx'

/** The Date Reel page's live examples, by the file they are in. */
export const DATE_REEL_DEMOS = {
  'date-reel-basic': DateReelBasicDemo,
  'date-reel-controlled': DateReelControlledDemo,
  'date-reel-limits': DateReelLimitsDemo,
  'date-reel-locale': DateReelLocaleDemo,
  'date-reel-form': DateReelFormDemo,
} satisfies Record<string, () => ReactNode>
