import type { ReactNode } from 'react'

import { SliderBasicDemo } from '../docs/demos/slider-basic.tsx'
import { SliderControlledDemo } from '../docs/demos/slider-controlled.tsx'
import { SliderDisabledDemo } from '../docs/demos/slider-disabled.tsx'
import { SliderFormDemo } from '../docs/demos/slider-form.tsx'
import { SliderRangeDemo } from '../docs/demos/slider-range.tsx'

/** The Slider page's live examples, by the file they are in. */
export const SLIDER_DEMOS = {
  'slider-basic': SliderBasicDemo,
  'slider-range': SliderRangeDemo,
  'slider-controlled': SliderControlledDemo,
  'slider-disabled': SliderDisabledDemo,
  'slider-form': SliderFormDemo,
} satisfies Record<string, () => ReactNode>
