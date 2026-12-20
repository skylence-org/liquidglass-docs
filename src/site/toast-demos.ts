import type { ReactNode } from 'react'

import { ToastActionDemo } from '../docs/demos/toast-action.tsx'
import { ToastBasicDemo } from '../docs/demos/toast-basic.tsx'
import { ToastGatherDemo } from '../docs/demos/toast-gather.tsx'
import { ToastKindsDemo } from '../docs/demos/toast-kinds.tsx'
import { ToastPositionDemo } from '../docs/demos/toast-position.tsx'
import { ToastStackDemo } from '../docs/demos/toast-stack.tsx'

/** The Toast page's live examples, by the file they are in. */
export const TOAST_DEMOS = {
  'toast-basic': ToastBasicDemo,
  'toast-kinds': ToastKindsDemo,
  'toast-action': ToastActionDemo,
  'toast-stack': ToastStackDemo,
  'toast-position': ToastPositionDemo,
  'toast-gather': ToastGatherDemo,
} satisfies Record<string, () => ReactNode>
