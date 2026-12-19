import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

const PLANS = [
  { value: 'free', label: 'Free' },
  { value: 'team', label: 'Team' },
  { value: 'business', label: 'Business' },
]

// `name` puts the value into the form, and `required` is checked by the browser: with nothing chosen the form
// does not submit and the browser says why.
export function SelectFormDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const plan = new FormData(event.currentTarget).get('plan')
    if (typeof plan === 'string') setSent(`Sent plan=${plan}`)
  }
  return (
    <div className="flex min-h-72 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <form onSubmit={submit} className="flex w-full max-w-xs flex-col items-center gap-4">
        <GlassSelect label="Plan" name="plan" required placeholder="Pick a plan" options={PLANS} className="w-full" />
        <button type="submit" className={BUTTON}>
          Subscribe
        </button>
      </form>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {sent}
      </p>
    </div>
  )
}
