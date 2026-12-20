import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassInput, GlassInputError } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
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
    <DemoScene>
      {(scene) => (
        <>
          <form onSubmit={submit} className="flex w-full max-w-xs flex-col items-center gap-2 px-4">
            <div className="flex w-full flex-col gap-1.5 pb-10">
              <label htmlFor="email-error" className="text-body-sm font-medium text-foreground">
                Email
              </label>
              <GlassInput
                id="email-error"
                name="email"
                type="email"
                required
                placeholder="ada@example.com"
                backdrop={scene}
                className="w-full"
                onInvalid={(event) => {
                  event.preventDefault()
                }}
              />
              <GlassInputError match="valueMissing">Enter your email.</GlassInputError>
              <GlassInputError match="typeMismatch">That does not look like an email.</GlassInputError>
            </div>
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
