import type { ReactNode } from 'react'

import type { DemoId } from '../docs/content.ts'
import { ButtonCornersDemo } from '../docs/demos/button-corners.tsx'
import { ButtonDemo } from '../docs/demos/button-demo.tsx'
import { ButtonLinkDemo } from '../docs/demos/button-link.tsx'
import { ButtonPropsDemo } from '../docs/demos/button-props.tsx'
import { ButtonPullDemo } from '../docs/demos/button-pull.tsx'
import { ButtonScrimDemo } from '../docs/demos/button-scrim.tsx'
import { ButtonTintedDemo } from '../docs/demos/button-tinted.tsx'
import { CARD_DEMOS } from './card-demos.ts'

/** Each live example, by the file it is in. */
export const DEMOS: Record<DemoId, () => ReactNode> = {
  'button-demo': ButtonDemo,
  'button-props': ButtonPropsDemo,
  'button-link': ButtonLinkDemo,
  'button-scrim': ButtonScrimDemo,
  'button-corners': ButtonCornersDemo,
  'button-tinted': ButtonTintedDemo,
  'button-pull': ButtonPullDemo,
  ...CARD_DEMOS,
}
