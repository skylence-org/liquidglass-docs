import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const FOODS = [
  {
    label: 'Fruit',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'pear', label: 'Pear' },
    ],
  },
  {
    label: 'Vegetables',
    options: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'leek', label: 'Leek' },
      { value: 'kale', label: 'Kale' },
    ],
  },
]

// An option group is `{ label, options }`; its label names the rows after it.
export function SelectGroupsDemo(): ReactNode {
  const [food, setFood] = useState('nothing yet')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassSelect
        label="Food"
        placeholder="Pick a food"
        options={FOODS}
        className="w-full max-w-xs"
        onValueChange={setFood}
      />
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chosen: {food}
      </p>
    </div>
  )
}
