import type { ReactNode } from 'react'

import { SearchAsyncDemo } from '../docs/demos/search-async.tsx'
import { SearchBasicDemo } from '../docs/demos/search-basic.tsx'
import { SearchControlledDemo } from '../docs/demos/search-controlled.tsx'
import { SearchEmptyDemo } from '../docs/demos/search-empty.tsx'
import { SearchFormDemo } from '../docs/demos/search-form.tsx'

/** The Search page's live examples, by the file they are in. */
export const SEARCH_DEMOS = {
  'search-basic': SearchBasicDemo,
  'search-async': SearchAsyncDemo,
  'search-empty': SearchEmptyDemo,
  'search-controlled': SearchControlledDemo,
  'search-form': SearchFormDemo,
} satisfies Record<string, () => ReactNode>
