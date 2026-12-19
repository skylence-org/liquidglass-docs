import type { ReactNode } from 'react'

import { AccordionControlledDemo } from '../docs/demos/accordion-controlled.tsx'
import { AccordionDisabledDemo } from '../docs/demos/accordion-disabled.tsx'
import { AccordionMultipleDemo } from '../docs/demos/accordion-multiple.tsx'
import { AccordionSingleDemo } from '../docs/demos/accordion-single.tsx'
import { AccordionVariantsDemo } from '../docs/demos/accordion-variants.tsx'

/** The Accordion page's live examples, by the file they are in. */
export const ACCORDION_DEMOS = {
  'accordion-single': AccordionSingleDemo,
  'accordion-multiple': AccordionMultipleDemo,
  'accordion-controlled': AccordionControlledDemo,
  'accordion-disabled': AccordionDisabledDemo,
  'accordion-variants': AccordionVariantsDemo,
} satisfies Record<string, () => ReactNode>
