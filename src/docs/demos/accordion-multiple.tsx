import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const ITEMS = [
  { value: 'shipping', title: 'Shipping', text: 'Orders leave the warehouse in two working days.' },
  { value: 'returns', title: 'Returns', text: 'Send anything back within thirty days.' },
  { value: 'warranty', title: 'Warranty', text: 'Every product has two years of cover.' },
]

// `multiple` lets more than one item stay open. An open card hides its pill: `GlassAccordionClose` closes
// the open card, and so does Escape.
export function AccordionMultipleDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassAccordion multiple defaultValue={['shipping']}>
        <GlassAccordionClose />
        <GlassAccordionList>
          {ITEMS.map((item) => (
            <GlassAccordionItem key={item.value} value={item.value}>
              <GlassAccordionTrigger>{item.title}</GlassAccordionTrigger>
              <GlassAccordionContent>{item.text}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordionList>
      </GlassAccordion>
    </div>
  )
}
