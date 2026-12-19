import '@skylence-ai/liquidglass-react/glass.css'
import { GlassInput, GlassInputError } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// A GlassInputError goes right after its field, in the same parent, and `match` names the validity flag it is the message
// for. A failed submit shakes the field and brings the pill in under it; the pill takes no room, so the field's wrapper
// leaves the space under it (`pb-10`). `onInvalid` keeps the browser's own bubble from covering the pill.
export function InputErrorDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    setSent(typeof email === 'string' ? `Sent ${email}` : 'Sent nothing')
  }
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <form onSubmit={submit} className="flex w-full max-w-xs flex-col items-center gap-2">
        <div className="flex w-full flex-col gap-1.5 pb-10">
          <label htmlFor="email" className="text-body-sm font-medium text-foreground">
            Email
          </label>
          <GlassInput
            id="email"
            name="email"
            type="email"
            required
            placeholder="ada@example.com"
            className="w-full"
            onInvalid={(event) => {
              event.preventDefault()
            }}
          />
          <GlassInputError match="valueMissing">Enter your email.</GlassInputError>
          <GlassInputError match="typeMismatch">That does not look like an email.</GlassInputError>
        </div>
        <button type="submit" className={BUTTON}>
          Subscribe
        </button>
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {sent}
        </p>
      </form>
    </div>
  )
}
