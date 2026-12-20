import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, toast } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Toasts pile up. The toaster at the app root shows `maxVisible` of them (3 by default) and the rest wait for
// room, so five toasts show three. Press the pile, or focus it with F6, and it opens into a list; swipe a
// toast towards its edge to send it away.
export function ToastStackDemo(): ReactNode {
  const [count, setCount] = useState(0)
  return (
    <DemoScene className="flex-wrap gap-3 p-6">
      {(scene) => (
        <>
          <GlassButton
            backdrop={scene}
            onClick={() => {
              toast({ title: `Message ${count + 1}`, description: 'Press the pile to open it.', duration: 10_000 })
              setCount(count + 1)
            }}
          >
            Add a toast
          </GlassButton>
          <GlassButton
            backdrop={scene}
            onClick={() => {
              toast.dismiss()
              setCount(0)
            }}
          >
            Clear
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
