import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `type="submit"` makes it the submit button of a form: Enter in the field presses it, and the form's
// `onSubmit` runs as it always does. The button stays pending while its `onAction` runs. `noValidate` leaves
// the check of the address to you: otherwise the browser would stop an invalid one before `onSubmit`, while the
// button still went pending and joined.
export function ActionButtonFormDemo(): ReactNode {
  const [sent, setSent] = useState('Nothing sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    setSent(typeof email === 'string' && email !== '' ? `Sent ${email}` : 'Sent nothing: the field is empty')
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <form noValidate onSubmit={submit} className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <input
            name="email"
            type="email"
            aria-label="Email"
            placeholder="you@example.com"
            className="h-10 w-56 rounded-full border border-border bg-background px-4 text-ui text-foreground"
          />
          <GlassActionButton
            type="submit"
            pendingLabel="Joining"
            successLabel="Joined"
            resetAfter={2000}
            onAction={() => wait(1000)}
          >
            Join
          </GlassActionButton>
        </div>
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {sent}
        </p>
      </form>
    </div>
  )
}
