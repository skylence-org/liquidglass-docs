import { useSweepNavigate } from '@skylence-ai/liquidglass-react'
import { useState, type MouseEvent, type ReactNode } from 'react'

const ROUTES = [
  { path: '/inbox', title: 'Inbox', fill: '#3291FF', ink: '#ffffff' },
  { path: '/sent', title: 'Sent', fill: '#30d158', ink: '#000000' },
  { path: '/drafts', title: 'Drafts', fill: '#ff9f0a', ink: '#000000' },
]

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
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-wrap justify-center gap-3">
          {ROUTES.map((link) => (
            <button
              key={link.path}
              type="button"
              aria-current={link.path === path ? 'page' : undefined}
              onClick={(event) => {
                visit(event, link.path)
              }}
              className={
                link.path === path
                  ? 'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background'
                  : 'h-9 cursor-pointer rounded-full border border-border-strong px-5 text-ui font-medium text-foreground'
              }
            >
              {link.title}
            </button>
          ))}
        </div>
        <div
          className="flex h-20 w-56 flex-col items-center justify-center gap-1 rounded-lg"
          style={{ background: route.fill, color: route.ink }}
        >
          <p className="text-body-sm font-medium">{route.title}</p>
          <p className="text-ui">{route.path}</p>
        </div>
      </div>
    </div>
  )
}
