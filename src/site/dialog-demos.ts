import type { ReactNode } from 'react'

import { DialogAlertDemo } from '../docs/demos/dialog-alert.tsx'
import { DialogControlledDemo } from '../docs/demos/dialog-controlled.tsx'
import { DialogFormDemo } from '../docs/demos/dialog-form.tsx'
import { DialogModalDemo } from '../docs/demos/dialog-modal.tsx'
import { DialogNonmodalDemo } from '../docs/demos/dialog-nonmodal.tsx'
import { DialogScrollDemo } from '../docs/demos/dialog-scroll.tsx'
import { DialogTrashDemo } from '../docs/demos/dialog-trash.tsx'

/** The Dialog page's live examples, by the file they are in. */
export const DIALOG_DEMOS = {
  'dialog-modal': DialogModalDemo,
  'dialog-alert': DialogAlertDemo,
  'dialog-nonmodal': DialogNonmodalDemo,
  'dialog-controlled': DialogControlledDemo,
  'dialog-form': DialogFormDemo,
  'dialog-scroll': DialogScrollDemo,
  'dialog-trash': DialogTrashDemo,
} satisfies Record<string, () => ReactNode>
