import '@skylence-ai/liquidglass-react/glass.css'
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

// A real <dialog>: it rises in the middle of the page over a dim, the page behind it is inert, and focus
// stays inside. Escape, a press outside and every `GlassDialogClose` close it, and the `value` of the close
// part that was pressed arrives as `returnValue`. `alert` is for a question that must be answered: a press
// outside does not close it, and focus starts on its first close part, the least destructive answer.
export function DialogModalDemo(): ReactNode {
  const [answer, setAnswer] = useState('Nothing asked yet')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassDialog
          onOpenChange={(open, details) => {
            if (!open)
              setAnswer(
                `Rename closed by ${details.reason}: ${details.returnValue === '' ? 'no answer' : details.returnValue}`,
              )
          }}
        >
          <GlassDialogTrigger>Rename</GlassDialogTrigger>
          <GlassDialogContent>
            <GlassDialogTitle>Rename Board</GlassDialogTitle>
            <GlassDialogDescription>Everyone on the team will see the new name.</GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose value="cancel">Cancel</GlassDialogClose>
              <GlassDialogClose value="save" variant="solid">
                Save
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
        <GlassDialog
          alert
          onOpenChange={(open, details) => {
            if (!open) setAnswer(`Alert answered: ${details.returnValue === '' ? details.reason : details.returnValue}`)
          }}
        >
          <GlassDialogTrigger>Delete</GlassDialogTrigger>
          <GlassDialogContent>
            <GlassDialogTitle>Delete this board?</GlassDialogTitle>
            <GlassDialogDescription>This cannot be undone.</GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose value="keep">Keep</GlassDialogClose>
              <GlassDialogClose value="delete" variant="destructive">
                Delete
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {answer}
      </p>
    </div>
  )
}
