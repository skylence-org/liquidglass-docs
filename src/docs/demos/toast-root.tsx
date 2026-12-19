import '@skylence-ai/liquidglass-react/glass.css'
import { toast } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// Plain code, outside any component: `toast` needs no hook and no context.
async function save(): Promise<void> {
  const id = toast.loading('Saving')
  await wait(1200)
  if (id !== undefined) toast.update(id, { title: 'Saved', type: 'success', duration: 3000 })
}

// Far down the tree: it reaches the toaster the app mounted, wherever that is.
function SaveButton(): ReactNode {
  return (
    <button
      type="button"
      onClick={() => {
        void save()
      }}
      className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
    >
      Save
    </button>
  )
}

// No toaster here: the app mounts one near its root (this page mounts it in the first example). It renders
// nothing itself: its stack stands in the top layer of the page, over everything else.
export function ToastRootDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div className="flex items-center gap-3">
        <SaveButton />
      </div>
    </div>
  )
}
