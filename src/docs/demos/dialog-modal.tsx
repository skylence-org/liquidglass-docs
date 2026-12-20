import '@skylence-ai/liquidglass-react/glass.css'
import { PencilIcon } from '@hugeicons/core-free-icons'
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
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Press it: the page dims and a pane of glass rises in the middle of the screen, a little past its size, then
// settled. A real <dialog>: the page behind it is inert and focus stays inside. Focus lands in the field; Enter saves,
// and Escape, Cancel or a press outside closes it and gives focus back to the button.
export function DialogModalDemo(): ReactNode {
  const [name, setName] = useState('Spring launch')
  const rename = (event: SubmitEvent<HTMLFormElement>): void => {
    const value = new FormData(event.currentTarget).get('name')
    if (typeof value === 'string') setName(value.trim())
  }
  return (
    <DemoScene className="min-h-[28rem]">
      {(scene) => (
        <GlassDialog>
          <GlassDialogTrigger
            backdrop={scene}
            size="lg"
            icon={<HugeiconsIcon icon={PencilIcon} />}
            iconPosition="start"
          >
            {name}
          </GlassDialogTrigger>
          <GlassDialogContent tint={0.9}>
            <GlassDialogTitle>Rename Board</GlassDialogTitle>
            <GlassDialogDescription>Everyone on the team will see the new name.</GlassDialogDescription>
            {/* A form with method="dialog" closes the dialog when it is submitted, and only if it is valid. */}
            <form method="dialog" className="flex flex-col gap-4" onSubmit={rename}>
              <input
                name="name"
                aria-label="Board name"
                defaultValue={name}
                required
                autoComplete="off"
                className="-mx-2 h-12 rounded-full bg-current/8 px-5 outline-none placeholder:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
              />
              <GlassDialogFooter>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose type="submit" variant="solid">
                  Save
                </GlassDialogClose>
              </GlassDialogFooter>
            </form>
          </GlassDialogContent>
        </GlassDialog>
      )}
    </DemoScene>
  )
}
