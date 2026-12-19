import type { ReactNode } from 'react'

import { ButtonCornersDemo } from '../docs/demos/button-corners.tsx'
import { ButtonDemo } from '../docs/demos/button-demo.tsx'
import { ButtonLinkDemo } from '../docs/demos/button-link.tsx'
import { ButtonPropsDemo } from '../docs/demos/button-props.tsx'
import { ButtonPullDemo } from '../docs/demos/button-pull.tsx'
import { ButtonScrimDemo } from '../docs/demos/button-scrim.tsx'
import { ButtonTintedDemo } from '../docs/demos/button-tinted.tsx'

/** The Button page's live examples, by the file they are in. */
export const BUTTON_DEMOS = {
  'button-demo': ButtonDemo,
  'button-props': ButtonPropsDemo,
  'button-link': ButtonLinkDemo,
  'button-scrim': ButtonScrimDemo,
  'button-corners': ButtonCornersDemo,
  'button-tinted': ButtonTintedDemo,
  'button-pull': ButtonPullDemo,
} satisfies Record<string, () => ReactNode>
