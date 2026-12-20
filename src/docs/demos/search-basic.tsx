import '@skylence-ai/liquidglass-react/glass.css'
import { Folder01Icon, LayoutGridIcon, UsersIcon, ZapIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const FILES = [
  'Friday khutbah notes.md',
  'Hajj checklist.pdf',
  'Nawawi forty hadith.pdf',
  'Ramadan plan.md',
  'Sirah reading list.md',
  'Zakat sheet.xlsx',
]

// The layers are what the field looks in. Declare them outside the component, or memoise them: the field
// reads the array again when it changes. A layer with `items` is ranked as you type, and the best match
// completes the text (Tab or the right arrow take it). `search` answers later: here the Files layer, half a second on.
const LAYERS: GlassSearchLayer[] = [
  {
    value: 'apps',
    label: 'Apps',
    icon: <HugeiconsIcon icon={LayoutGridIcon} />,
    items: [
      { value: 'calendar', label: 'Calendar', keywords: ['hijri'] },
      { value: 'maps', label: 'Maps' },
      { value: 'notes', label: 'Notes' },
      { value: 'prayer-times', label: 'Prayer times', keywords: ['salah', 'adhan'] },
      { value: 'qibla', label: 'Qibla', keywords: ['compass', 'kaaba'] },
      { value: 'quran', label: 'Quran', keywords: ['mushaf'] },
    ],
  },
  {
    value: 'files',
    label: 'Files',
    icon: <HugeiconsIcon icon={Folder01Icon} />,
    search: (query, signal) =>
      new Promise((resolve) => {
        const timer = setTimeout(() => {
          resolve(
            FILES.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({
              value: name,
              label: name,
              description: 'Documents',
            })),
          )
        }, 500)
        signal.addEventListener('abort', () => {
          clearTimeout(timer)
        })
      }),
  },
  {
    value: 'people',
    label: 'People',
    icon: <HugeiconsIcon icon={UsersIcon} />,
    items: [
      { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
      { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
      { value: 'musab', label: 'Musab ibn Umayr', description: 'Envoy to Medina' },
      { value: 'umar', label: 'Umar ibn al-Khattab', description: 'Al-Faruq' },
    ],
  },
  {
    value: 'actions',
    label: 'Actions',
    icon: <HugeiconsIcon icon={ZapIcon} />,
    items: [
      { value: 'new-note', label: 'New note', keywords: ['create', 'write'] },
      { value: 'sadaqah', label: 'Give sadaqah', keywords: ['charity', 'donate'] },
      { value: 'mute', label: 'Mute for prayer', keywords: ['silence', 'quiet'] },
      { value: 'night', label: 'Night mode', keywords: ['dark'] },
    ],
  },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Click the field and wait: its layers bud off the end as droplets. Type "n" and they melt back in. `limit={3}` keeps the
// list inside the stage; choose a result and the field empties.
export function SearchBasicDemo(): ReactNode {
  const [opened, setOpened] = useState<string | null>(null)
  return (
    <DemoScene className="min-h-[36rem]">
      {(scene) => (
        <GlassSearch
          label="Search"
          placeholder={opened === null ? 'Search' : `Opened ${opened}. Search again`}
          layers={LAYERS}
          limit={3}
          backdrop={scene}
          className="w-[calc(100%-2rem)] max-w-md"
          onAction={(item) => {
            setOpened(item.label)
          }}
        />
      )}
    </DemoScene>
  )
}
