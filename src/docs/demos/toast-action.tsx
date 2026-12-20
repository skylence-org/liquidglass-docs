import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, toast } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The toaster sits at the app root, so this example mounts none. `action` adds a button after the text, and
// the toast closes when it is pressed. `duration: 0` keeps a toast until it is closed, and `toast.dismiss()`
// closes one by its id, or every toast with no id.
export function ToastActionDemo(): ReactNode {
  const [status, setStatus] = useState('report.pdf is here')
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <GlassButton
              backdrop={scene}
              onClick={() => {
                setStatus('report.pdf is deleted')
                toast({
                  title: 'report.pdf deleted',
                  action: {
                    label: 'Undo',
                    onAction: () => {
                      setStatus('report.pdf is here')
                    },
                  },
                })
              }}
            >
              Delete the file
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                toast({ title: 'New version available', description: 'Reload to update.', duration: 0 })
              }}
            >
              Keep on screen
            </GlassButton>
            <GlassButton
              backdrop={scene}
              onClick={() => {
                toast.dismiss()
              }}
            >
              Dismiss all
            </GlassButton>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {status}
          </p>
        </>
      )}
    </DemoScene>
  )
}
