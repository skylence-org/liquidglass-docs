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

// `modal={false}` puts the dialog beside the page: nothing is dimmed or made inert. It is controlled, and a
// press outside is refused, so pressing the page's own button leaves it open; Escape and its close part close
// it. `inline` keeps it inside this box, at the top, clear of the button.
export function DialogNonmodalDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  return (
    <div className="relative flex min-h-80 w-full flex-col items-center justify-end gap-4 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassDialog
          modal={false}
          open={open}
          onOpenChange={(next, details) => {
            if (details.reason === 'outside') return
            setOpen(next)
          }}
        >
          <GlassDialogTrigger>Tips</GlassDialogTrigger>
          <GlassDialogContent inline className="top-4 bottom-auto">
            <GlassDialogTitle>Tip of the day</GlassDialogTitle>
            <GlassDialogDescription>
              Press the button below: the count goes up and this stays open. Escape or the button here closes it.
            </GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose variant="solid">Got it</GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
        <button
          type="button"
          onClick={() => {
            setCount(count + 1)
          }}
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          Pressed {count}
        </button>
      </div>
    </div>
  )
}
