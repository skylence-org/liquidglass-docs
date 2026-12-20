import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassButton,
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A form inside the popover. It is controlled so that a valid submit can shut it. Save is a submit button, not a
// close part: the browser blocks the submit while the `required` field is empty, so the popover stays open until
// it is filled. `GlassPopoverClose` is the cancel.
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
    <DemoScene>
      {(scene) => (
        <>
          <GlassPopover open={open} onOpenChange={setOpen}>
            <GlassPopoverTrigger backdrop={scene}>Rename</GlassPopoverTrigger>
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
                  <GlassButton type="submit" material="tinted" className="bg-[#0a84ff] text-white">
                    Save
                  </GlassButton>
                </div>
              </form>
            </GlassPopoverContent>
          </GlassPopover>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {name}
          </p>
        </>
      )}
    </DemoScene>
  )
}
