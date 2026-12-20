import '@skylence-ai/liquidglass-react/glass.css'
import {
  ArchiveIcon,
  ArrowLeft02Icon,
  BellOffIcon,
  Clock01Icon,
  Delete02Icon,
  Flag02Icon,
  MailOpenIcon,
  MoreHorizontalIcon,
  Tag01Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

type Pick = (word: string) => () => void

/** What the three dots open. It sits beside the toolbar, not inside it: a button group styles every button in it. */
function MoreItems({ pick }: { pick: Pick }): ReactNode {
  return (
    <GlassDropdownMenuContent aria-label="More" data-glass-tone="light" tint={0.9} className="text-neutral-900">
      <GlassDropdownMenuItem onSelect={pick('Mark as read')}>
        <HugeiconsIcon icon={MailOpenIcon} />
        Mark as read
      </GlassDropdownMenuItem>
      <GlassDropdownMenuItem onSelect={pick('Add label')}>
        <HugeiconsIcon icon={Tag01Icon} />
        Add label
      </GlassDropdownMenuItem>
      <GlassDropdownMenuItem onSelect={pick('Mute thread')}>
        <HugeiconsIcon icon={BellOffIcon} />
        Mute thread
      </GlassDropdownMenuItem>
      <GlassDropdownMenuSeparator />
      <GlassDropdownMenuItem destructive onSelect={pick('Delete')}>
        <HugeiconsIcon icon={Delete02Icon} />
        Delete
      </GlassDropdownMenuItem>
    </GlassDropdownMenuContent>
  )
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `asChild` puts the trigger's behaviour (the open and shut, `aria-haspopup`, `aria-expanded`, the arrow keys) on
// your own element: here the three dots of a button group, which stand apart in a body of their own and unfold
// into the menu. Where the row would not fit (a phone), the labels step aside and the icons carry it.
export function DropdownAsChildDemo(): ReactNode {
  const [done, setDone] = useState('Nothing done yet')
  const pick: Pick = (word) => (): void => {
    setDone(`${word} pressed`)
  }
  return (
    <DemoScene className="@container">
      {(scene) => (
        <>
          <GlassDropdownMenu over="center">
            <GlassButtonGroup aria-label="Message" backdrop={scene}>
              <GlassButtonGroup material="tinted" className="bg-neutral-900 text-white">
                <GlassButtonGroupItem aria-label="Back" className="px-0" onClick={pick('Back')}>
                  <HugeiconsIcon icon={ArrowLeft02Icon} />
                </GlassButtonGroupItem>
              </GlassButtonGroup>
              <GlassButtonGroup material="tinted">
                <GlassButtonGroupItem className="@max-[440px]:px-0" onClick={pick('Archive')}>
                  <HugeiconsIcon icon={ArchiveIcon} />
                  <span className="@max-[440px]:sr-only">Archive</span>
                </GlassButtonGroupItem>
                <GlassButtonGroupItem className="@max-[440px]:px-0" onClick={pick('Report')}>
                  <HugeiconsIcon icon={Flag02Icon} />
                  <span className="@max-[440px]:sr-only">Report</span>
                </GlassButtonGroupItem>
              </GlassButtonGroup>
              <GlassButtonGroup backdrop={scene} material="clear">
                <GlassButtonGroupItem className="@max-[440px]:px-0" onClick={pick('Snooze')}>
                  <HugeiconsIcon icon={Clock01Icon} />
                  <span className="@max-[440px]:sr-only">Snooze</span>
                </GlassButtonGroupItem>
              </GlassButtonGroup>
              <GlassButtonGroup material="tinted">
                <GlassDropdownMenuTrigger asChild>
                  <GlassButtonGroupItem aria-label="More" className="px-0">
                    <HugeiconsIcon icon={MoreHorizontalIcon} />
                  </GlassButtonGroupItem>
                </GlassDropdownMenuTrigger>
              </GlassButtonGroup>
            </GlassButtonGroup>
            <MoreItems pick={pick} />
          </GlassDropdownMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {done}
          </p>
        </>
      )}
    </DemoScene>
  )
}
