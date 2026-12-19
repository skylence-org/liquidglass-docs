import type { ReactNode } from 'react'

import { ButtonGroupActionsDemo } from '../docs/demos/button-group-actions.tsx'
import { ButtonGroupMultipleDemo } from '../docs/demos/button-group-multiple.tsx'
import { ButtonGroupNestedDemo } from '../docs/demos/button-group-nested.tsx'
import { ButtonGroupSingleDemo } from '../docs/demos/button-group-single.tsx'
import { ButtonGroupVerticalDemo } from '../docs/demos/button-group-vertical.tsx'

/** The Button Group page's live examples, by the file they are in. */
export const BUTTON_GROUP_DEMOS = {
  'button-group-actions': ButtonGroupActionsDemo,
  'button-group-single': ButtonGroupSingleDemo,
  'button-group-multiple': ButtonGroupMultipleDemo,
  'button-group-vertical': ButtonGroupVerticalDemo,
  'button-group-nested': ButtonGroupNestedDemo,
} satisfies Record<string, () => ReactNode>
