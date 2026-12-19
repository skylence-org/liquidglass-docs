import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

// A slider in a form: `name` submits its value as a number input's does.
export function SliderFormDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('volume')
    setSent(typeof value === 'string' ? `Sent volume=${value}` : 'Sent nothing')
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <form onSubmit={submit} className="flex w-full max-w-sm flex-col items-center gap-4">
        <GlassSlider label="Volume" showValue name="volume" defaultValue={25} className="w-full" />
        <button
          type="submit"
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          Save
        </button>
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {sent}
        </p>
      </form>
    </div>
  )
}
