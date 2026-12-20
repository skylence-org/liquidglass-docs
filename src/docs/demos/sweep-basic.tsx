import '@skylence-ai/liquidglass-react/glass.css'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import { useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

import { DemoScene } from '../../site/demo-scene.tsx'

// The wave's four colours, from the back of it to its front: deep, vivid, light, pale.
const GREEN = ['#009646', '#35ba00', '#8ceb5a', '#c4ff78']

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

function Footnote({ paid, onBack }: { paid: boolean; onBack: () => void }): ReactNode {
  return (
    <p className="h-10 text-sm text-neutral-600 dark:text-neutral-400">
      {paid ? (
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
        >
          Back to the order
        </button>
      ) : (
        'Two tickets, Friday at 20:00'
      )}
    </p>
  )
}

async function turn(control: HTMLElement | null, pay: () => void): Promise<void> {
  const work = wait(600)
  try {
    const { sweepFrom, sweepPage } = await import('@skylence-ai/liquidglass/page-effects')
    const played = control !== null && sweepPage({ ...sweepFrom(control, 'center'), colors: GREEN, work, change: pay })
    await work
    if (!played) pay()
  } catch {
    pay()
  }
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Press it: the button waits on the payment (a timer here), lands its success, and a wave of colour opens from under it
// over the whole screen with the next page behind it. `sweepPage` turns the page behind the wave. `sweepFrom` reads
// the button for where the wave starts ('center' is a ring out of it), `work` is what the wave waits on and `change`
// turns the page: it runs once, inside the view transition, so the state update is flushed at once. `false` means
// nothing played (no view transitions, a hidden page, a sweep already on the screen) and `change` was not called.
// The effects load on the first press, so a visitor who never presses does not pay for them.
export function SweepBasicDemo(): ReactNode {
  const [paid, setPaid] = useState(false)
  // Changed to hand the button back to idle.
  const [order, setOrder] = useState(0)
  const button = useRef<HTMLButtonElement>(null)
  const pay = (): void => {
    flushSync(() => {
      setPaid(true)
    })
  }
  return (
    <DemoScene className="min-h-[28rem] flex-col gap-6 text-center">
      {() => (
        <>
          {/* As tall above the button as below it, so the button stays in the middle of the grid. */}
          <p className="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
            {paid ? 'Paid' : '$48.00'}
          </p>
          <GlassActionButton
            ref={button}
            resetKey={order}
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
            pendingLabel="Paying"
            successLabel="Paid"
            onAction={() => turn(button.current, pay)}
            icon={<HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />}
          >
            Pay now
          </GlassActionButton>
          <Footnote
            paid={paid}
            onBack={() => {
              setPaid(false)
              setOrder((n) => n + 1)
            }}
          />
        </>
      )}
    </DemoScene>
  )
}
