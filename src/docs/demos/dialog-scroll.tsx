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

const SECTIONS = Array.from(
  { length: 14 },
  (_, i) => `Section ${i + 1}: what it says about the way the service is used.`,
)

// The pane is never a scroll box itself, since the glass is drawn a little past its edge: long content
// scrolls in an element of its own inside, and the title and the answers stay in view. The element can be
// focused, so the keyboard scrolls it.
export function DialogScrollDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassDialog>
        <GlassDialogTrigger>Read the terms</GlassDialogTrigger>
        <GlassDialogContent>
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
    </div>
  )
}
