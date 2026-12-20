import '@skylence-ai/liquidglass-react/glass.css'
import { File01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchItem, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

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

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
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
    <DemoScene>
      {(scene) => (
        <>
          <p role="status" className="absolute top-5 h-5 text-ui text-muted-foreground">
            {sent}
          </p>
          <form onSubmit={submit} className="flex w-full max-w-md justify-center px-4">
            <GlassSearch
              label="Search the site"
              placeholder="Search the site"
              name="q"
              layers={LAYERS}
              backdrop={scene}
              className="w-full"
              onAction={open}
            />
          </form>
        </>
      )}
    </DemoScene>
  )
}
