import type { ReactNode } from 'react'

import { CheckboxBasicDemo } from '../docs/demos/checkbox-basic.tsx'
import { CheckboxControlledDemo } from '../docs/demos/checkbox-controlled.tsx'
import { CheckboxDisabledDemo } from '../docs/demos/checkbox-disabled.tsx'
import { CheckboxLabelDemo } from '../docs/demos/checkbox-label.tsx'
import { CheckboxOptionsDemo } from '../docs/demos/checkbox-options.tsx'

/** The Checkbox page's live examples, by the file they are in. */
export const CHECKBOX_DEMOS = {
  'checkbox-basic': CheckboxBasicDemo,
  'checkbox-label': CheckboxLabelDemo,
  'checkbox-controlled': CheckboxControlledDemo,
  'checkbox-disabled': CheckboxDisabledDemo,
  'checkbox-options': CheckboxOptionsDemo,
} satisfies Record<string, () => ReactNode>
