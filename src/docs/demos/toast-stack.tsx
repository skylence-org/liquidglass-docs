import '@skylence-ai/liquidglass-react/glass.css'
import { toast } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// Toasts pile up. The toaster at the app root shows `maxVisible` of them (3 by default) and the rest wait for
// room, so five toasts show three. Press the pile, or focus it with F6, and it opens into a list; swipe a
// toast towards its edge to send it away.
export function ToastStackDemo(): ReactNode {
  const [count, setCount] = useState(0)
  return (
    <div className="flex min-h-48 w-full flex-wrap items-center justify-center gap-3 rounded-xl bg-stage p-6">
      <button
        type="button"
        onClick={() => {
          toast({ title: `Message ${count + 1}`, description: 'Press the pile to open it.', duration: 10_000 })
          setCount(count + 1)
        }}
        className={BUTTON}
      >
        Add a toast
      </button>
      <button
        type="button"
        onClick={() => {
          toast.dismiss()
          setCount(0)
        }}
        className={BUTTON}
      >
        Clear
      </button>
    </div>
  )
}
