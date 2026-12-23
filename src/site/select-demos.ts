import type { ReactNode } from 'react'

import { SelectBasicDemo } from '../docs/demos/select-basic.tsx'
import { SelectControlledDemo } from '../docs/demos/select-controlled.tsx'
import { SelectDisabledDemo } from '../docs/demos/select-disabled.tsx'
import { SelectFormDemo } from '../docs/demos/select-form.tsx'
import { SelectGroupsDemo } from '../docs/demos/select-groups.tsx'
import { SelectSearchDemo } from '../docs/demos/select-search.tsx'

/** The Select page's live examples, by the file they are in. */
export const SELECT_DEMOS = {
  'select-basic': SelectBasicDemo,
  'select-groups': SelectGroupsDemo,
  'select-search': SelectSearchDemo,
  'select-controlled': SelectControlledDemo,
  'select-disabled': SelectDisabledDemo,
  'select-form': SelectFormDemo,
} satisfies Record<string, () => ReactNode>
