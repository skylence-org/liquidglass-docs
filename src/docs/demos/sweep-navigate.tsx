import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, useSweepNavigate } from '@skylence-ai/liquidglass-react'
import { useState, type MouseEvent, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const ROUTES = [
  { path: '/inbox', title: 'Inbox', fill: '#3291FF', ink: '#ffffff' },
  { path: '/sent', title: 'Sent', fill: '#30d158', ink: '#000000' },
  { path: '/drafts', title: 'Drafts', fill: '#ff9f0a', ink: '#000000' },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `useSweepNavigate(navigate, pathname)` returns `go(href, control, options)`: it calls your router's
// `navigate` behind the wave and settles once `pathname` has changed, so the wave is drawn over the
// route that was committed. The router here is a piece of state; in an app it is your own
// (`router.push` and `usePathname()` in Next.js). `go` resolves with whether the sweep played.
export function SweepNavigateDemo(): ReactNode {
  const [path, setPath] = useState('/inbox')
  const go = useSweepNavigate(setPath, path)
  const route = ROUTES.find((candidate) => candidate.path === path) ?? ROUTES[0]!
  const visit = (event: MouseEvent<HTMLButtonElement>, to: string): void => {
    void go(to, event.currentTarget, { from: 'top' })
  }
  return (
    <DemoScene className="flex-col gap-5 p-6">
      {(scene) => (
        <>
          <div className="flex flex-wrap justify-center gap-3">
            {ROUTES.map((link) => {
              const current = link.path === path
              return (
                <GlassButton
                  key={`${link.path}-${String(current)}`}
                  backdrop={current ? undefined : scene}
                  material={current ? 'tinted' : undefined}
                  aria-current={current ? 'page' : undefined}
                  className={current ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : undefined}
                  onClick={(event) => {
                    visit(event, link.path)
                  }}
                >
                  {link.title}
                </GlassButton>
              )
            })}
          </div>
          <div
            className="flex h-20 w-56 flex-col items-center justify-center gap-1 rounded-lg"
            style={{ background: route.fill, color: route.ink }}
          >
            <p className="text-body-sm font-medium">{route.title}</p>
            <p className="text-ui">{route.path}</p>
          </div>
        </>
      )}
    </DemoScene>
  )
}
