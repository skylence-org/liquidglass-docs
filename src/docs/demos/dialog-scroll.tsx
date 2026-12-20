import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const SECTIONS = Array.from(
  { length: 14 },
  (_, i) => `Section ${i + 1}: what it says about the way the service is used.`,
)

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The pane is never a scroll box itself, since the glass is drawn a little past its edge: long content
// scrolls in an element of its own inside, and the title and the answers stay in view. The element can be
// focused, so the keyboard scrolls it.
export function DialogScrollDemo(): ReactNode {
  return (
    <DemoScene>
      {(scene) => (
        <GlassDialog>
          <GlassDialogTrigger backdrop={scene}>Read the terms</GlassDialogTrigger>
          <GlassDialogContent tint={0.9}>
            <GlassDialogTitle>Terms of use</GlassDialogTitle>
            <div
              tabIndex={0}
              role="region"
              aria-label="Terms"
              className="mt-3 max-h-48 overflow-y-auto pr-2 text-ui text-muted-foreground"
            >
              {SECTIONS.map((text) => (
                <p key={text} className="mb-2">
                  {text}
                </p>
              ))}
            </div>
            <GlassDialogFooter>
              <GlassDialogClose>Decline</GlassDialogClose>
              <GlassDialogClose variant="solid">Accept</GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
      )}
    </DemoScene>
  )
}
