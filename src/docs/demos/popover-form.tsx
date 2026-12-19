import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

// A form inside the popover. It is controlled so that a valid submit can shut it. Save is a plain submit button, not
// a close part: the browser blocks the submit while the `required` field is empty, so the popover stays open until
// it is filled. `GlassPopoverClose` is the cancel.
const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

export function PopoverFormDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('No name yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('name')
    if (typeof value === 'string') setName(`Named ${value}`)
    setOpen(false)
  }
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassPopover open={open} onOpenChange={setOpen}>
        <GlassPopoverTrigger>Rename</GlassPopoverTrigger>
        <GlassPopoverContent>
          <form onSubmit={submit} className="flex flex-col gap-3">
            <GlassPopoverTitle>Rename the board</GlassPopoverTitle>
            <input
              name="name"
              required
              aria-label="Board name"
              placeholder="Board name"
              className="h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground"
            />
            <div className="flex justify-end gap-2">
              <GlassPopoverClose>Cancel</GlassPopoverClose>
              <button type="submit" className={BUTTON}>
                Save
              </button>
            </div>
          </form>
        </GlassPopoverContent>
      </GlassPopover>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {name}
      </p>
    </div>
  )
}
