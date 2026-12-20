import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `type="submit"` makes it the form's submit button: Enter in the field presses it, and `onSubmit` runs as ever.
// `noValidate` leaves checking the address to you, so the button never goes pending on an invalid one.
export function ActionButtonFormDemo(): ReactNode {
  const [sent, setSent] = useState('Nothing sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    setSent(typeof email === 'string' && email !== '' ? `Sent ${email}` : 'Sent nothing: the field is empty')
  }
  return (
    <DemoScene grid={false}>
      {() => (
        <form noValidate onSubmit={submit} className="flex flex-wrap items-center justify-center gap-3">
          <input
            name="email"
            type="email"
            aria-label="Email"
            placeholder="you@example.com"
            className="h-12 w-56 rounded-full border border-border bg-background px-5 text-ui text-foreground"
          />
          <GlassActionButton
            type="submit"
            size="lg"
            material="tinted"
            className="bg-blue-600 text-white"
            pendingLabel="Joining"
            successLabel="Joined"
            resetAfter={2000}
            onAction={() => wait(1000)}
          >
            Subscribe
          </GlassActionButton>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {sent}
          </p>
        </form>
      )}
    </DemoScene>
  )
}
