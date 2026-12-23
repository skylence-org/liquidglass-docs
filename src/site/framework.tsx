import { Tabs } from 'radix-ui'
import { useSyncExternalStore, type ReactNode } from 'react'

import { DEFAULT_FRAMEWORK, FRAMEWORKS, isFramework, type FrameworkId } from '../docs/frameworks.ts'
import { FRAMEWORK_KEY, UI } from './ui.ts'

// The framework the reader picked, shared by every code sample on every page. It lives in
// localStorage; the server and the first client render show `DEFAULT_FRAMEWORK`, and a stored
// choice replaces it right after hydration.
let choice: FrameworkId | undefined
const listeners = new Set<() => void>()

function read(): FrameworkId {
  if (choice === undefined) {
    try {
      const stored = localStorage.getItem(FRAMEWORK_KEY)
      choice = isFramework(stored) ? stored : DEFAULT_FRAMEWORK
    } catch {
      // Storage is blocked: the choice lasts until the page closes.
      choice = DEFAULT_FRAMEWORK
    }
  }
  return choice
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  // Another tab picked one.
  const onStorage = (event: StorageEvent): void => {
    if (event.key === FRAMEWORK_KEY) {
      choice = undefined
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function pick(id: FrameworkId): void {
  choice = id
  try {
    localStorage.setItem(FRAMEWORK_KEY, id)
  } catch {
    // Storage is blocked: the choice is kept for this page only.
  }
  for (const listener of listeners) listener()
}

/** The picked framework. */
export const useFramework = (): FrameworkId => useSyncExternalStore(subscribe, read, () => DEFAULT_FRAMEWORK)

const tab =
  'press h-8 shrink-0 cursor-pointer rounded-md px-3 text-ui text-muted-foreground transition-colors hover:text-foreground data-[state=active]:bg-muted data-[state=active]:font-medium data-[state=active]:text-foreground'

/**
 * A row of framework tabs over the panel of the picked one. Arrow keys, Home and End move between
 * the tabs (Radix Tabs), and picking one switches every other group of tabs on the site too.
 */
export function FrameworkTabs({
  panel,
  only,
}: {
  panel: (id: FrameworkId) => ReactNode
  /** The frameworks to show, when it is not all of them. A picked one that is not here leaves React's open. */
  only?: FrameworkId[] | undefined
}): ReactNode {
  const picked = useFramework()
  const id = only === undefined || only.includes(picked) ? picked : DEFAULT_FRAMEWORK
  return (
    <Tabs.Root
      value={id}
      onValueChange={(value) => {
        if (isFramework(value)) pick(value)
      }}
      className="flex min-w-0 flex-col gap-3"
    >
      <Tabs.List aria-label={UI.docs.framework} className="flex gap-1 overflow-x-auto">
        {FRAMEWORKS.filter((f) => only === undefined || only.includes(f.id)).map((f) => (
          <Tabs.Trigger key={f.id} value={f.id} className={tab}>
            {f.name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content value={id} className="flex min-w-0 flex-col gap-5">
        {panel(id)}
      </Tabs.Content>
    </Tabs.Root>
  )
}

/** The five frameworks and their packages. */
export function FrameworkList(): ReactNode {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
      {FRAMEWORKS.map((framework) => (
        <li key={framework.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
          <span className="w-20 text-body-sm font-medium text-foreground">{framework.name}</span>
          <code className="min-w-0 flex-1 font-mono text-ui break-all text-muted-foreground">{framework.pkg}</code>
          <span className="text-caption text-faint">{UI.docs.ready}</span>
        </li>
      ))}
    </ul>
  )
}
