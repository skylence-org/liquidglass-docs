import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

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

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The page mounts one `GlassToaster`, this one, and `toast` can be called from anywhere, plain code outside
// any component included: it needs no hook and no context. Press the buttons
// one at a time: the toaster shows three toasts at once and the others wait for room. A toast goes by itself
// after 5 seconds, a `loading` one stays until it is closed, and `toast.promise` turns its toast into
// `success` or `error` as the promise settles, and `toast.update` changes a toast by its id. An error is announced at once, the others politely.
export function ToastKindsDemo(): ReactNode {
  return (
    <DemoScene className="flex-wrap gap-3 p-6">
      {(scene) => (
        <>
          <GlassToaster />
          {KINDS.map(([name, show]) => (
            <GlassButton
              key={name}
              backdrop={scene}
              onClick={() => {
                show()
              }}
            >
              {name}
            </GlassButton>
          ))}
        </>
      )}
    </DemoScene>
  )
}
