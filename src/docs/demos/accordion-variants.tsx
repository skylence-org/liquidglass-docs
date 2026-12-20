import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const QUESTIONS = [
  {
    value: 'hours',
    question: 'When does the fast begin and end?',
    answer: 'It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib.',
  },
  {
    value: 'excused',
    question: 'Who may leave the fast?',
    answer:
      'The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day.',
  },
  {
    value: 'fitr',
    question: 'What is zakat al-fitr?',
    answer:
      'A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid.',
  },
  {
    value: 'zakat',
    question: 'How is zakat worked out?',
    answer: 'One fortieth of the savings above the nisab that have been held for a lunar year.',
  },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `variant="tiles"` is a block of tiles: press a question and its tile steps away from the block, its corners round
// and its height springs open while the answer clears from a blur. Press another and the two move together.
// It needs no list around the items. The default variant is `pills`.
export function AccordionVariantsDemo(): ReactNode {
  return (
    <DemoScene rows={11} className="min-h-[30rem]">
      {(scene) => (
        <GlassAccordion backdrop={scene} variant="tiles" defaultValue={['hours']} className="max-w-md">
          {QUESTIONS.map((item) => (
            <GlassAccordionItem key={item.value} value={item.value}>
              <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
              <GlassAccordionContent>{item.answer}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      )}
    </DemoScene>
  )
}
