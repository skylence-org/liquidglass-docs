import type { ReactNode } from 'react'

import { SlideAlarmDemo } from '../docs/demos/slide-alarm.tsx'
import { SlideAsyncDemo } from '../docs/demos/slide-async.tsx'
import { SlideBasicDemo } from '../docs/demos/slide-basic.tsx'
import { SlideDisabledDemo } from '../docs/demos/slide-disabled.tsx'
import { SlideFormDemo } from '../docs/demos/slide-form.tsx'
import { SlideResetDemo } from '../docs/demos/slide-reset.tsx'

/** The Slide to Confirm page's live examples, by the file they are in. */
export const SLIDE_DEMOS = {
  'slide-alarm': SlideAlarmDemo,
  'slide-basic': SlideBasicDemo,
  'slide-reset': SlideResetDemo,
  'slide-disabled': SlideDisabledDemo,
  'slide-async': SlideAsyncDemo,
  'slide-form': SlideFormDemo,
} satisfies Record<string, () => ReactNode>
