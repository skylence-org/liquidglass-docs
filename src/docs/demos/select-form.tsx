import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const PLANS = [
  { value: 'free', label: 'Free' },
  { value: 'team', label: 'Team' },
  { value: 'business', label: 'Business' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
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
    <DemoScene>
      {(scene) => (
        <>
          <form onSubmit={submit} className="flex flex-col items-center gap-4">
            <GlassSelect label="Plan" name="plan" required placeholder="Pick a plan" options={PLANS} backdrop={scene} />
            <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
              Subscribe
            </GlassButton>
          </form>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {sent}
          </p>
        </>
      )}
    </DemoScene>
  )
}
