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

// `modal={false}` puts the dialog beside the page: nothing is dimmed or made inert, and the page stays
// in use while it is open. It still closes with Escape, with a press outside and with its close part.
export function DialogNonmodalDemo(): ReactNode {
  const [count, setCount] = useState(0)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassDialog modal={false}>
          <GlassDialogTrigger>Tips</GlassDialogTrigger>
          <GlassDialogContent>
            <GlassDialogTitle>Tip of the day</GlassDialogTitle>
            <GlassDialogDescription>
              Keep this open and carry on: the page behind it still works.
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
