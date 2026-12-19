import '@skylence-ai/liquidglass-react/glass.css'
import { toast } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// The toaster sits at the app root, so this example mounts none. `action` adds a button after the text, and
// the toast closes when it is pressed. `duration: 0` keeps a toast until it is closed, and `toast.dismiss()`
// closes one by its id, or every toast with no id.
export function ToastActionDemo(): ReactNode {
  const [status, setStatus] = useState('report.pdf is here')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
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
          className={BUTTON}
        >
          Delete the file
        </button>
        <button
          type="button"
          onClick={() => {
            toast({ title: 'New version available', description: 'Reload to update.', duration: 0 })
          }}
          className={BUTTON}
        >
          Keep on screen
        </button>
        <button
          type="button"
          onClick={() => {
            toast.dismiss()
          }}
          className={BUTTON}
        >
          Dismiss all
        </button>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {status}
      </p>
    </div>
  )
}
