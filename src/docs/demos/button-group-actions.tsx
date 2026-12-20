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
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

type Scene = HTMLCanvasElement | undefined
type Pick = (word: string) => () => void

/** The three dots: their own body of glass, and a menu that opens against it. */
function More({ scene, pick }: { scene: Scene; pick: Pick }): ReactNode {
  return (
    <GlassMenu>
      <GlassButtonGroup backdrop={scene}>
        <GlassMenuTrigger asChild>
          <GlassButtonGroupItem aria-label="More" className="px-0">
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </GlassButtonGroupItem>
        </GlassMenuTrigger>
      </GlassButtonGroup>
      <GlassMenuContent aria-label="More">
        <GlassMenuItem onSelect={pick('Mark as read')}>
          <HugeiconsIcon icon={MailOpenIcon} />
          Mark as read
        </GlassMenuItem>
        <GlassMenuItem onSelect={pick('Add label')}>
          <HugeiconsIcon icon={Tag01Icon} />
          Add label
        </GlassMenuItem>
        <GlassMenuItem onSelect={pick('Mute thread')}>
          <HugeiconsIcon icon={BellOffIcon} />
          Mute thread
        </GlassMenuItem>
        <GlassMenuSeparator />
        <GlassMenuItem destructive onSelect={pick('Delete')}>
          <HugeiconsIcon icon={Delete02Icon} />
          Delete
        </GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  )
}

// The actions of a message: nested groups, the outer one only spaces them. A group takes its own colour
// (Back) or clear glass (Snooze), and `reveal` is the word of an icon, shown under the pointer or the focus.
export function ButtonGroupActionsDemo(): ReactNode {
  const [done, setDone] = useState('Nothing done yet')
  const pick: Pick = (word) => (): void => {
    setDone(`${word} pressed`)
  }
  return (
    <DemoScene className="@container">
      {(scene) => (
        <>
          <GlassButtonGroup aria-label="Message" backdrop={scene}>
            <GlassButtonGroup backdrop={scene} material="tinted" className="bg-neutral-900 text-white">
              <GlassButtonGroupItem reveal="Back" onClick={pick('Back')}>
                <HugeiconsIcon icon={ArrowLeft02Icon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GlassButtonGroup backdrop={scene}>
              <GlassButtonGroupItem
                reveal="Archive"
                onClick={pick('Archive')}
                className="@min-[440px]:[--glass-open:1]"
              >
                <HugeiconsIcon icon={ArchiveIcon} />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem reveal="Report" onClick={pick('Report')} className="@min-[440px]:[--glass-open:1]">
                <HugeiconsIcon icon={Flag02Icon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GlassButtonGroup backdrop={scene} material="clear">
              <GlassButtonGroupItem reveal="Snooze" onClick={pick('Snooze')}>
                <HugeiconsIcon icon={Clock01Icon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <More scene={scene} pick={pick} />
          </GlassButtonGroup>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {done}
          </p>
        </>
      )}
    </DemoScene>
  )
}
