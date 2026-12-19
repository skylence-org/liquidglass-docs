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

// A `disabled` item cannot be pressed and the keys skip it. `collapsible={false}` keeps one item open: the
// open one cannot be closed, only swapped for another.
export function AccordionDisabledDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassAccordion collapsible={false} defaultValue={['shipping']}>
        <GlassAccordionList>
          {ITEMS.map((item) => (
            <GlassAccordionItem key={item.value} value={item.value} disabled={item.value === 'returns'}>
              <GlassAccordionTrigger>{item.title}</GlassAccordionTrigger>
              <GlassAccordionContent>{item.text}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordionList>
      </GlassAccordion>
    </div>
  )
}
