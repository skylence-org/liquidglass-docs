import '@skylence-ai/liquidglass-react/glass.css'
import { GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// `name` makes a hidden input that carries the ISO value into the form. Until a reel is turned the picker has no value
// (it only starts at now), so the form sends an empty one; give it a `defaultValue` to send one from the start.
export function DateReelFormDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const starts = new FormData(event.currentTarget).get('starts')
    setSent(typeof starts === 'string' && starts !== '' ? `Sent starts=${starts}` : 'Sent nothing: no reel was turned')
  }
  return (
    <div className="flex min-h-[378px] w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <form onSubmit={submit} className="flex flex-col items-center gap-4">
        <GlassDateReel aria-label="Starts" name="starts" />
        <button type="submit" className={BUTTON}>
          Schedule
        </button>
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {sent}
        </p>
      </form>
    </div>
  )
}
