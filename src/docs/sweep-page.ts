// The Sweep page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { SWEEP_OPTIONS } from './sweep-api.ts'

/** The Sweep page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type SweepDemoId = 'sweep-basic' | 'sweep-theme' | 'sweep-navigate' | 'sweep-work' | 'sweep-options'

export const SWEEP_PAGE: DocPage = {
  slug: 'sweep',
  group: 'glass',
  title: 'Sweep',
  description: 'A page turn: a wave of colour that crosses the screen while the page changes behind it.',
  blocks: [
    {
      type: 'p',
      text: 'A sweep is for the one step that changes everything on the screen: paying, signing in, switching the theme. For a change in a part of the page it is too much, and most links should just open their page. To wait for an action and show how it ended, an [Action button](action-button) is enough, and it can end in a sweep of its own.',
    },
    {
      type: 'p',
      text: 'It is a function and not a component: `sweepPage` from `@skylence-ai/liquidglass/page-effects`, the same in every framework. The examples import it at the first press, so a visitor who never sweeps does not load it. With a package manager that hides the packages of your packages, such as pnpm, install `@skylence-ai/liquidglass` itself too.',
    },
    { type: 'h', text: 'Turn a page' },
    { type: 'demo', demo: 'sweep-basic' },
    {
      type: 'p',
      text: '`change` runs inside a view transition, which takes its picture of the new page as soon as `change` is done. So the new page has to be there by then: flush the update in it (`flushSync` in React), or return a promise that settles once it is rendered (`nextTick()` in Vue). When `sweepPage` returns `false`, nothing plays and `change` is not called: change the page yourself.',
    },
    { type: 'h', text: 'Switch the theme' },
    { type: 'demo', demo: 'sweep-theme' },
    {
      type: 'p',
      text: '`turnTheme` is the sweep for a theme switch: a band in place of the wave, in other colours on the way to dark than on the way to light. The function you give it sets the theme. It is called exactly once, also where nothing can play.',
    },
    { type: 'h', text: 'Change the route' },
    { type: 'demo', demo: 'sweep-navigate', only: ['react', 'vue'] },
    {
      type: 'p',
      text: 'Only the router knows when the new route is on the page, so two packages have a function that waits for it: `useSweepNavigate` in React, for a router such as that of Next.js, and `sweepNavigate` in Vue, for vue-router and Nuxt. What the route needs first, such as its data, goes in the `ready` option. In Nuxt, turn `experimental.viewTransition` off for these routes: a page runs one view transition at a time.',
    },
    { type: 'h', text: 'Wait for the work' },
    { type: 'demo', demo: 'sweep-work' },
    {
      type: 'p',
      text: 'A `work` that rejects leaves the page as it was, and telling the user is up to you. One that never settles keeps the sweep on the screen and every later one waiting outside, so race it against a timeout. `canSweep()` says whether a sweep can start now, and `endSweep()` ends the one that is running.',
    },
    { type: 'h', text: 'Side, look and colour' },
    { type: 'demo', demo: 'sweep-options' },
    {
      type: 'p',
      text: 'The band is also what plays where there is no WebGL2. Where the browser has no view transitions, nothing plays and `sweepPage` returns `false`.',
    },
    { type: 'h', text: 'API reference' },
    {
      type: 'list',
      items: [
        '`sweepPage(options)` turns the page, and returns whether a sweep plays.',
        '`sweepFrom(control, from)` works out `at`, `keep`, `under`, `span`, `above` and `from` for the element that was pressed. Spread it into the options.',
        '`turnTheme(to, control, set)` turns the theme to `light` or `dark`, and returns whether a sweep plays.',
        '`canSweep()` and `endSweep()` take nothing.',
        '`useSweepNavigate(navigate, pathname)`, in React, returns `go(href, control, options)`. `sweepNavigate(router, to, control, options)` is the one in Vue. Both give a promise of whether the sweep played, and take the options below except `work` and `change`, and `ready`.',
      ],
    },
    { type: 'p', text: 'The options of `sweepPage`:' },
    { type: 'fields', of: 'SweepOptions', rows: SWEEP_OPTIONS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'Under reduced motion there is no wave: the old page fades into the new one.',
        'What the sweep draws is `aria-hidden`, and a screen reader hears nothing of it. Say what changed as you would without a sweep: move the focus to the new page, or write it in an element with `role="status"`.',
        'Mark what must not lean with the page, such as a row that keeps moving, with `data-sweep-above`, and the box around a control that should stay as it is with `data-sweep-keep`.',
      ],
    },
  ],
}
