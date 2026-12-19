import '@skylence-ai/liquidglass-react/glass.css'
import { GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

const SIDES = ['top', 'bottom'] as const
const ALIGNS = ['start', 'center', 'end'] as const

function Choices<T extends string>({
  names,
  value,
  onPick,
}: {
  names: readonly T[]
  value: T
  onPick: (name: T) => void
}): ReactNode {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {names.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={value === name}
          onClick={() => {
            onPick(name)
          }}
          className="h-8 cursor-pointer rounded-full bg-muted px-3 text-ui font-medium text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
        >
          {name}
        </button>
      ))}
    </div>
  )
}

// `side` is the edge the stack stands on and `align` where along it: start, center or end. The toaster here
// stands only for a few seconds after each press, so it does not take the toasts of the other examples.
export function ToastPositionDemo(): ReactNode {
  const [side, setSide] = useState<(typeof SIDES)[number]>('bottom')
  const [align, setAlign] = useState<(typeof ALIGNS)[number]>('center')
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (run !== 0) toast({ title: `${side} ${align}`, duration: 2500 })
    const gone =
      run === 0
        ? undefined
        : setTimeout(() => {
            setRun(0)
          }, 3200)
    return () => {
      clearTimeout(gone)
    }
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [run])
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      {run === 0 ? null : <GlassToaster key={run} side={side} align={align} />}
      <Choices names={SIDES} value={side} onPick={setSide} />
      <Choices names={ALIGNS} value={align} onPick={setAlign} />
      <button
        type="button"
        onClick={() => {
          setRun(run + 1)
        }}
        className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
      >
        Show a toast
      </button>
    </div>
  )
}
