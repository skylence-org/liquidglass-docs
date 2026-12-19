import '@skylence-ai/liquidglass-react/glass.css'
import { GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

const KINDS: [name: string, show: () => void][] = [
  [
    'Default',
    () => {
      toast('Event created')
    },
  ],
  [
    'Success',
    () => {
      toast.success('Saved')
    },
  ],
  [
    'Error',
    () => {
      toast.error({ title: 'Upload failed', description: 'The file is too large.' })
    },
  ],
  [
    'Loading',
    () => {
      const id = toast.loading('Uploading')
      void wait(3000).then(() => {
        toast.dismiss(id)
      })
    },
  ],
  [
    'Update',
    () => {
      const id = toast.loading('Saving')
      void wait(1200).then(() => {
        if (id !== undefined) toast.update(id, { title: 'Saved', type: 'success', duration: 3000 })
      })
    },
  ],
  [
    'Promise',
    () => {
      void toast.promise(wait(1500), { loading: 'Saving', success: 'Saved', error: 'Could not save' })
    },
  ],
]

// The page mounts one `GlassToaster`, this one, and `toast` can be called from anywhere, plain code outside
// any component included: it needs no hook and no context. Press the buttons
// one at a time: the toaster shows three toasts at once and the others wait for room. A toast goes by itself
// after 5 seconds, a `loading` one stays until it is closed, and `toast.promise` turns its toast into
// `success` or `error` as the promise settles, and `toast.update` changes a toast by its id. An error is announced at once, the others politely.
export function ToastKindsDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-wrap items-center justify-center gap-3 rounded-xl bg-stage p-6">
      <GlassToaster />
      {KINDS.map(([name, show]) => (
        <button
          key={name}
          type="button"
          onClick={() => {
            show()
          }}
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          {name}
        </button>
      ))}
    </div>
  )
}
