import '@skylence-ai/liquidglass-react/glass.css'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton, GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import { useRef, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const NEWS = [
  { title: 'Event created', description: 'Friday, June 12 at 10:00', action: 'Undo' },
  { title: 'Message sent', description: 'To the whole design team', action: 'Undo' },
  { title: 'Hollis joined the board', description: 'They can edit the launch plan', action: 'Open' },
  { title: 'Invoice sent', description: 'Inès Moreau · $240.00', action: 'View' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Press it: at the top right of the screen the page leans in, a toast comes up out of it and a ripple runs out as the page
// lets go. Press again and the toasts pile up behind the newest. Press the pile and it opens into a list; swipe a
// toast down, close it from its corner, or wait: each leaves by itself after five seconds.
// Place one `GlassToaster` in the app (the page mounts this one) and call `toast()` from anywhere.
export function ToastBasicDemo(): ReactNode {
  const count = useRef(0)
  const notify = (): void => {
    const news = NEWS[count.current++ % NEWS.length]!
    toast({ title: news.title, description: news.description, action: { label: news.action, onAction: () => {} } })
  }
  return (
    <DemoScene className="min-h-[28rem]">
      {(scene) => (
        <>
          <GlassButton
            backdrop={scene}
            size="lg"
            icon={<HugeiconsIcon icon={Notification01Icon} />}
            iconPosition="start"
            onClick={notify}
          >
            Notify
          </GlassButton>
          <GlassToaster />
        </>
      )}
    </DemoScene>
  )
}
