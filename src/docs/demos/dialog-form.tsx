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
import { useState, type ReactNode, type SubmitEvent } from 'react'

// A `<form method="dialog">` in the pane: a close part with `type="submit"` submits it, and the form closes the
// dialog once it is valid, so a field that is `required` keeps it open. Cancel is an ordinary close part.
export function DialogFormDemo(): ReactNode {
  const [name, setName] = useState('No name yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    const value = new FormData(event.currentTarget).get('name')
    if (typeof value === 'string') setName(`Named ${value}`)
  }
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDialog>
        <GlassDialogTrigger>Name the board</GlassDialogTrigger>
        <GlassDialogContent>
          <form method="dialog" onSubmit={submit}>
            <GlassDialogTitle>New board</GlassDialogTitle>
            <GlassDialogDescription>Give it a name your team will know.</GlassDialogDescription>
            <input
              name="name"
              required
              aria-label="Board name"
              placeholder="Board name"
              className="mt-4 h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground"
            />
            <GlassDialogFooter>
              <GlassDialogClose value="cancel" formNoValidate>
                Cancel
              </GlassDialogClose>
              <GlassDialogClose type="submit" value="create" variant="solid">
                Create
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {name}
      </p>
    </div>
  )
}
