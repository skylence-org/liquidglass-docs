import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassAccordion,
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

// `variant` is `pills` (the default): pills that each grow into a card. `tiles` is a block of tiles that
// part to let one open, and it needs no list around the items.
export function AccordionVariantsDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full flex-wrap items-start justify-center gap-8 rounded-xl bg-stage p-6">
      <GlassAccordion defaultValue={['returns']}>
        <GlassAccordionList>
          {ITEMS.map((item) => (
            <GlassAccordionItem key={item.value} value={item.value}>
              <GlassAccordionTrigger>{item.title}</GlassAccordionTrigger>
              <GlassAccordionContent>{item.text}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordionList>
      </GlassAccordion>
      <GlassAccordion variant="tiles" defaultValue={['returns']}>
        {ITEMS.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger>{item.title}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.text}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </div>
  )
}
