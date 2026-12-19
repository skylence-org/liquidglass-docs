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

// One item is open at a time: opening another closes the open one. `GlassAccordionClose` closes the open
// card, and so does Escape. `defaultValue` lists the items that are open to begin with.
export function AccordionSingleDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassAccordion defaultValue={['shipping']}>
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
