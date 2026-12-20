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
  GlassButton,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const ITEMS = [
  { value: 'shipping', title: 'Shipping', text: 'Orders leave the warehouse in two working days.' },
  { value: 'returns', title: 'Returns', text: 'Send anything back within thirty days.' },
  { value: 'warranty', title: 'Warranty', text: 'Every product has two years of cover.' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Controlled: `value` lists the open items and `onValueChange` hands you the list the accordion asks for.
// Setting it yourself, as the buttons do, opens and closes the items. Previous, Next and Close step from
// card to card; they show while a card is open.
export function AccordionControlledDemo(): ReactNode {
  const [open, setOpen] = useState<string[]>(['returns'])
  return (
    <DemoScene className="min-h-[30rem] flex-col gap-4 p-6 max-sm:min-h-[30rem]">
      {(scene) => (
        <>
          <GlassAccordion backdrop={scene} value={open} onValueChange={setOpen}>
            <div className="mb-3 flex gap-2">
              <GlassAccordionPrevious backdrop={scene} />
              <GlassAccordionNext backdrop={scene} />
              <GlassAccordionClose backdrop={scene} />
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
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setOpen(['warranty'])
              }}
            >
              Open Warranty
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setOpen([])
              }}
            >
              Close all
            </GlassButton>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {open.length === 0 ? 'Nothing open' : `Open: ${open.join(', ')}`}
          </p>
        </>
      )}
    </DemoScene>
  )
}
