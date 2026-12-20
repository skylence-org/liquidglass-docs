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
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const PILLARS = [
  {
    value: 'shahada',
    title: 'Shahada',
    text: 'The testimony that there is no god but Allah, and that Muhammad is His messenger.',
  },
  {
    value: 'salah',
    title: 'Salah',
    text: 'Five prayers a day, at dawn, noon, afternoon, sunset and night, facing the Kaaba.',
  },
  { value: 'zakat', title: 'Zakat', text: 'One fortieth of the savings held for a year, given to those in need.' },
  { value: 'sawm', title: 'Sawm', text: 'The fast of Ramadan: no food or drink from dawn until sunset, for a month.' },
  {
    value: 'hajj',
    title: 'Hajj',
    text: 'The pilgrimage to Mecca, once in a lifetime for those who are able to make it.',
  },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Press a pill: it grows into a card with its text while the others make room. One item is open at a time: opening
// another closes the open one. The arrows step from card to card; the cross, or Escape, hands the card back to its pill.
export function AccordionSingleDemo(): ReactNode {
  return (
    <DemoScene cols={15} rows={13} className="min-h-[40rem] p-6 sm:p-12">
      {(scene) => (
        <GlassAccordion backdrop={scene} className="flex h-[34rem] w-full max-w-xl items-center gap-4 px-4 sm:gap-6">
          <div className="flex flex-col gap-5">
            <GlassAccordionPrevious backdrop={scene} aria-label="Previous pillar" />
            <GlassAccordionNext backdrop={scene} aria-label="Next pillar" />
          </div>
          <GlassAccordionList aria-label="The five pillars of Islam">
            {PILLARS.map((pillar) => (
              <GlassAccordionItem key={pillar.value} value={pillar.value}>
                <GlassAccordionTrigger>{pillar.title}</GlassAccordionTrigger>
                <GlassAccordionContent>
                  <p>
                    <span className="font-medium">{pillar.title}.</span> {pillar.text}
                  </p>
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordionList>
          <div className="absolute end-4 top-4">
            <GlassAccordionClose backdrop={scene} aria-label="Close" />
          </div>
        </GlassAccordion>
      )}
    </DemoScene>
  )
}
