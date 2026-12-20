import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassButton,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Controlled: `open` is yours, and a request to open or close changes nothing until you set it. `onOpenChange`
// says why: `trigger`, `escape`, `outside`, `close` or `form`. Here an outside press is refused, so only
// Escape and the buttons close it.
export function DialogControlledDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('Closed')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassButton
            backdrop={scene}
            tint={0.2}
            onClick={() => {
              setOpen(true)
              setNote('Open')
            }}
          >
            Open it
          </GlassButton>
          <GlassDialog
            open={open}
            onOpenChange={(next, details) => {
              if (details.reason === 'outside') {
                setNote('A press outside was refused')
                return
              }
              setOpen(next)
              setNote(next ? 'Open' : `Closed by ${details.reason}`)
            }}
          >
            <GlassDialogContent tint={0.9}>
              <GlassDialogTitle>You decide</GlassDialogTitle>
              <GlassDialogDescription>
                Press outside: nothing happens. Escape and the button close it.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose variant="solid">Close</GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {note}
          </p>
        </>
      )}
    </DemoScene>
  )
}
