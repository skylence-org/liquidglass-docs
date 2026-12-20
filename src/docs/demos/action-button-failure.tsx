import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import { useRef, useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A rejected promise, or an `onAction` that throws, is a failure: idle again, `errorLabel` for its label until the next
// press, and `onActionError` gets the error. The first press fails and the second succeeds.
export function ActionButtonFailureDemo(): ReactNode {
  const presses = useRef(0)
  const [message, setMessage] = useState('Press it')
  return (
    <DemoScene grid={false}>
      {() => (
        <>
          <GlassActionButton
            size="lg"
            material="tinted"
            className="bg-rose-600 text-white"
            pendingLabel="Uploading"
            successLabel="Uploaded"
            errorLabel="Try again"
            resetAfter={2000}
            onAction={async () => {
              presses.current += 1
              await wait(1000)
              if (presses.current % 2 === 1) throw new Error('The connection dropped')
              setMessage('Uploaded')
            }}
            onActionError={(error) => {
              setMessage(error instanceof Error ? error.message : 'Failed')
            }}
          >
            Upload
          </GlassActionButton>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {message}
          </p>
        </>
      )}
    </DemoScene>
  )
}
