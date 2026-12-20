import '@skylence-ai/liquidglass-react/glass.css'
import { Cancel01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `alert` is for a question that must be answered: a press outside does not close it, and focus starts on its first
// close part, the least destructive answer. Three answers stack, the main one (Save) on top and Cancel at the bottom;
// the one that throws the changes away is destructive, in red words. The `value` of the close part that was pressed
// arrives as `returnValue`.
export function DialogAlertDemo(): ReactNode {
  const [answer, setAnswer] = useState('Nothing asked yet')
  return (
    <DemoScene className="min-h-[28rem]">
      {(scene) => (
        <>
          <GlassDialog
            alert
            onOpenChange={(open, details) => {
              if (!open)
                setAnswer(
                  details.returnValue === '' ? `Closed by ${details.reason}` : `Answered ${details.returnValue}`,
                )
            }}
          >
            <GlassDialogTrigger
              backdrop={scene}
              size="lg"
              icon={<HugeiconsIcon icon={Cancel01Icon} />}
              iconPosition="start"
            >
              Close Draft
            </GlassDialogTrigger>
            <GlassDialogContent tint={0.9}>
              <GlassDialogTitle>Save the changes to “Spring launch”?</GlassDialogTitle>
              <GlassDialogDescription>If you don’t, they will be lost.</GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose value="cancel">Cancel</GlassDialogClose>
                <GlassDialogClose variant="destructive" value="discard">
                  Don’t Save
                </GlassDialogClose>
                <GlassDialogClose variant="solid" value="save">
                  Save
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {answer}
          </p>
        </>
      )}
    </DemoScene>
  )
}
