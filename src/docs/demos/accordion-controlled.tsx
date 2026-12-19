import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const ITEMS = [
  { value: 'shipping', title: 'Shipping', text: 'Orders leave the warehouse in two working days.' },
  { value: 'returns', title: 'Returns', text: 'Send anything back within thirty days.' },
  { value: 'warranty', title: 'Warranty', text: 'Every product has two years of cover.' },
]

const BUTTON = 'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background'

// Controlled: `value` lists the open items and `onValueChange` hands you the list the accordion asks for.
// Setting it yourself, as the buttons do, opens and closes the items. Previous, Next and Close step from
// card to card; they show while a card is open.
export function AccordionControlledDemo(): ReactNode {
  const [open, setOpen] = useState<string[]>(['returns'])
  return (
    <div className="flex min-h-80 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassAccordion value={open} onValueChange={setOpen}>
        <div className="mb-3 flex gap-2">
          <GlassAccordionPrevious />
          <GlassAccordionNext />
          <GlassAccordionClose />
        </div>
        <GlassAccordionList>
          {ITEMS.map((item) => (
            <GlassAccordionItem key={item.value} value={item.value}>
              <GlassAccordionTrigger>{item.title}</GlassAccordionTrigger>
              <GlassAccordionContent>{item.text}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordionList>
      </GlassAccordion>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setOpen(['warranty'])
          }}
          className={BUTTON}
        >
          Open Warranty
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen([])
          }}
          className={BUTTON}
        >
          Close all
        </button>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {open.length === 0 ? 'Nothing open' : `Open: ${open.join(', ')}`}
      </p>
    </div>
  )
}
