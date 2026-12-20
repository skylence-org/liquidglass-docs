import '@skylence-ai/liquidglass-react/glass.css'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton, GlassInput, GlassInputError } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// The label sits above the field and the messages come right after it, in the same parent: the GlassInputError pills
// float over what is below, so the row is laid out by the field and its button alone.
function EmailField({ scene, onEdit }: { scene: HTMLCanvasElement; onEdit: () => void }): ReactNode {
  return (
    <div className="relative min-w-0 @max-md:pb-10 @md:flex-1">
      <label
        htmlFor="subscribe-email"
        className="absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white"
      >
        Email
      </label>
      <GlassInput
        id="subscribe-email"
        name="email"
        size="lg"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        clearable={false}
        start={<HugeiconsIcon icon={Mail01Icon} />}
        backdrop={scene}
        className="w-full"
        onChange={onEdit}
        onInvalid={(event) => {
          event.preventDefault()
        }}
      />
      <GlassInputError match="valueMissing">Enter your email address.</GlassInputError>
      <GlassInputError match="typeMismatch">Enter a valid email address.</GlassInputError>
    </div>
  )
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A GlassInput is a real <input> in a pill of glass, so `id`, `name`, `type` and `placeholder` are the input's own and a
// <label htmlFor> works as it does anywhere. Press Subscribe with the field empty, or with text that is not an email:
// the field shakes and the message rises in under it. The button is tinted glass in Apple's system blue.
export function InputBasicDemo(): ReactNode {
  const [subscribed, setSubscribed] = useState(false)
  return (
    <DemoScene className="min-h-[30rem]" gridOffset={[-64, 0]}>
      {(scene) => (
        <div className="@container flex w-full max-w-xl justify-center px-4">
          <form
            className="flex w-full max-w-md flex-col gap-2 @md:flex-row @md:items-center"
            onSubmit={(event) => {
              event.preventDefault()
              setSubscribed(true)
            }}
          >
            <EmailField
              scene={scene}
              onEdit={() => {
                setSubscribed(false)
              }}
            />
            <div className="@max-md:self-center">
              <GlassButton
                type="submit"
                size="lg"
                material="tinted"
                className="bg-[#007AFF] text-white dark:bg-[#0A84FF]"
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </GlassButton>
            </div>
          </form>
        </div>
      )}
    </DemoScene>
  )
}
