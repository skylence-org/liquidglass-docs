import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Controlled: `open` is yours, and a request to open or close changes nothing until you set it. `onOpenChange`
// says why: `trigger`, `escape`, `outside`, `close` or `form`. Here an outside press is refused, so only
// Escape and the buttons close it.
export function DialogControlledDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('Closed')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <button
        type="button"
        onClick={() => {
          setOpen(true)
          setNote('Open')
        }}
        className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
      >
        Open it
      </button>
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
        <GlassDialogContent>
          <GlassDialogTitle>You decide</GlassDialogTitle>
          <GlassDialogDescription>
            Press outside: nothing happens. Escape and the button close it.
          </GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose variant="solid">Close</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {note}
      </p>
    </div>
  )
}
