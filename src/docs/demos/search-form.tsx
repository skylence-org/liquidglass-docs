import '@skylence-ai/liquidglass-react/glass.css'
import { File01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchItem, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'pages',
    label: 'Pages',
    icon: <HugeiconsIcon icon={File01Icon} />,
    items: [
      { value: 'pricing', label: 'Pricing' },
      { value: 'status', label: 'Status' },
    ],
  },
]

// `name` is the field's name in a form: the text goes with the form as an input's does. Enter on a
// highlighted result runs `onAction`; with none highlighted, here "billing", it submits the form.
export function SearchFormDemo(): ReactNode {
  const [sent, setSent] = useState('Nothing sent yet')
  const open = (item: GlassSearchItem): void => {
    setSent(`Opened ${item.label}`)
  }
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const text = new FormData(event.currentTarget).get('q')
    setSent(
      typeof text === 'string' && text !== '' ? `Searched the site for ${text}` : 'Sent nothing: the field is empty',
    )
  }
  return (
    <div className="flex min-h-80 w-full flex-col items-center justify-start gap-4 rounded-xl bg-stage p-6">
      <form onSubmit={submit} className="flex w-full flex-col items-center gap-4">
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {sent}
        </p>
        <GlassSearch label="Search the site" placeholder="Search the site" name="q" layers={LAYERS} onAction={open} />
      </form>
    </div>
  )
}
