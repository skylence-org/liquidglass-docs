import '@skylence-ai/liquidglass-react/glass.css'
import { Delete02Icon, RotateCcwIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassButton,
  GlassCheckbox,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

type Ask = { open: boolean; suppress: boolean; setSuppress: (next: boolean) => void }

/** The alert itself: an icon, what will happen, a box to stop asking, and the two answers. */
function TrashDialog({
  ask,
  onChange,
}: {
  ask: Ask
  onChange: (open: boolean, confirmed: boolean) => void
}): ReactNode {
  return (
    <GlassDialog
      alert
      open={ask.open}
      onOpenChange={(next, details) => {
        onChange(next, details.returnValue === 'confirm')
      }}
    >
      <GlassDialogContent tint={0.9}>
        <GlassDialogIcon>
          <HugeiconsIcon icon={Delete02Icon} />
        </GlassDialogIcon>
        <GlassDialogTitle>Empty the trash?</GlassDialogTitle>
        <GlassDialogDescription>Three boards will be deleted for good. You can’t undo this.</GlassDialogDescription>
        <div className="flex items-center gap-2">
          <GlassCheckbox id="trash-suppress" size="sm" checked={ask.suppress} onCheckedChange={ask.setSuppress} />
          <label htmlFor="trash-suppress" className="text-ui font-medium">
            Don’t ask again
          </label>
        </div>
        <GlassDialogFooter>
          <GlassDialogClose>Cancel</GlassDialogClose>
          <GlassDialogClose variant="solid" value="confirm">
            Empty Trash
          </GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  )
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// An alert that asks before it deletes: `GlassDialogIcon` sits above the title, the title says what will happen and
// the answer that does it is the main one (`value="confirm"`), not a red one. The dialog is controlled, so the page
// decides when to ask: once "Don't ask again" is ticked, the next press empties the trash at once.
export function DialogTrashDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [emptied, setEmptied] = useState(false)
  const [asking, setAsking] = useState(true)
  const [suppress, setSuppress] = useState(false)
  return (
    <DemoScene className="min-h-[28rem]">
      {(scene) => (
        <>
          <GlassButton
            backdrop={scene}
            size="lg"
            icon={<HugeiconsIcon icon={emptied ? RotateCcwIcon : Delete02Icon} />}
            iconPosition="start"
            onClick={() => {
              if (emptied) setEmptied(false)
              else if (asking) setOpen(true)
              else setEmptied(true)
            }}
          >
            {emptied ? 'Put them back' : 'Empty Trash'}
          </GlassButton>
          <TrashDialog
            ask={{ open, suppress, setSuppress }}
            onChange={(next, confirmed) => {
              setOpen(next)
              if (next || !confirmed) return
              setEmptied(true)
              if (suppress) setAsking(false)
            }}
          />
        </>
      )}
    </DemoScene>
  )
}
