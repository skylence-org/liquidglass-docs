import '@skylence-ai/liquidglass-react/glass.css'
import { GlassToaster, toast } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

const SIDES = ['top', 'bottom'] as const
const ALIGNS = ['start', 'center', 'end'] as const
type Shown = { id: number; side: (typeof SIDES)[number]; align: (typeof ALIGNS)[number] }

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
  const [shown, setShown] = useState<Shown | null>(null)
  useEffect(() => {
    if (shown !== null) toast({ title: `${shown.side} ${shown.align}`, duration: 2500 })
    const gone =
      shown === null
        ? undefined
        : setTimeout(() => {
            setShown(null)
          }, 3200)
    return () => {
      clearTimeout(gone)
    }
  }, [shown])
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      {shown === null ? null : <GlassToaster key={shown.id} side={shown.side} align={shown.align} />}
      <Choices names={SIDES} value={side} onPick={setSide} />
      <Choices names={ALIGNS} value={align} onPick={setAlign} />
      <button
        type="button"
        onClick={() => {
          setShown({ id: (shown?.id ?? 0) + 1, side, align })
        }}
        className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
      >
        Show a toast
      </button>
    </div>
  )
}
