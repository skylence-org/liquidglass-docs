import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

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

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// An option group is `{ label, options }`; its label names the rows after it.
export function SelectGroupsDemo(): ReactNode {
  return (
    <DemoScene gridOffset={[0, 14]}>
      {(scene) => <GlassSelect label="Food" placeholder="Pick a food" options={FOODS} backdrop={scene} />}
    </DemoScene>
  )
}
