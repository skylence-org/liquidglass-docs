import type { ReactNode } from 'react'

import { ActionButtonBasicDemo } from '../docs/demos/action-button-basic.tsx'
import { ActionButtonFailureDemo } from '../docs/demos/action-button-failure.tsx'
import { ActionButtonFormDemo } from '../docs/demos/action-button-form.tsx'
import { ActionButtonOptionsDemo } from '../docs/demos/action-button-options.tsx'
import { ActionButtonResetDemo } from '../docs/demos/action-button-reset.tsx'

/** The Action Button page's live examples, by the file they are in. */
export const ACTION_BUTTON_DEMOS = {
  'action-button-basic': ActionButtonBasicDemo,
  'action-button-failure': ActionButtonFailureDemo,
  'action-button-reset': ActionButtonResetDemo,
  'action-button-form': ActionButtonFormDemo,
  'action-button-options': ActionButtonOptionsDemo,
} satisfies Record<string, () => ReactNode>
