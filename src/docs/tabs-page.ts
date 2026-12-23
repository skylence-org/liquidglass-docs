// The Tabs page, kept apart from the page list.

import type { DocPage } from './content.ts'
import { TAB_OPTION, TAB_PANEL_PROPS, TABS_PROPS } from './tabs-api.ts'

/** The Tabs page's live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type TabsDemoId =
  | 'tabs-distance'
  | 'tabs-basic'
  | 'tabs-controlled'
  | 'tabs-disabled'
  | 'tabs-vertical'
  | 'tabs-panels'

export const TABS_PAGE: DocPage = {
  slug: 'tabs',
  group: 'glass',
  title: 'Tabs',
  description: 'A segmented control whose glass lens slides to the tab you pick.',
  blocks: [
    {
      type: 'p',
      text: '`GlassTabs` offers a few options that are all in view, of which one is chosen: the range of a chart, the parts of a settings page. With a `GlassTabPanel` for each tab it also shows the part that goes with it. For a long list of options take a [Select](select), for on or off a [Switch](switch).',
    },
    {
      type: 'p',
      text: 'It needs no `backdrop`: the lens bends the labels, which the tabs draw themselves. Without WebGL2 a plain pill marks the chosen tab.',
    },
    { type: 'h', text: 'A figure that follows the tabs' },
    { type: 'demo', demo: 'tabs-distance' },
    {
      type: 'p',
      text: 'A drag works as well as a click: the lens follows the pointer, and letting go chooses the tab it is over.',
    },
    { type: 'h', text: 'Tabs of their own' },
    { type: 'demo', demo: 'tabs-basic' },
    {
      type: 'p',
      text: "Say nothing about the start and the first tab that is not disabled is chosen; `null` chooses none. `bg-stage`, `text-ui` and `text-muted-foreground` are this site's classes for the stage and its text.",
    },
    { type: 'h', text: 'Controlled' },
    { type: 'demo', demo: 'tabs-controlled' },
    {
      type: 'p',
      text: 'The tabs only ask: a choice that your state does not take over is not made. That is where you can stop someone from leaving a tab with unsaved work.',
    },
    { type: 'h', text: 'A disabled tab' },
    { type: 'demo', demo: 'tabs-disabled' },
    { type: 'p', text: 'A disabled tab stays in view, and the arrow keys skip it.' },
    { type: 'h', text: 'Vertical' },
    { type: 'demo', demo: 'tabs-vertical' },
    {
      type: 'p',
      text: 'Leave `orientation` out and the tabs see for themselves how they lie. When your styles turn the row into a column on a wide screen, the arrow keys turn with it.',
    },
    { type: 'h', text: 'With panels' },
    { type: 'demo', demo: 'tabs-panels' },
    {
      type: 'p',
      text: 'All the panels are in the page and the ones not chosen are hidden, so what the user typed in one is still there when they come back to it.',
    },
    { type: 'h', text: 'API reference' },
    { type: 'props', of: 'GlassTabs', selector: 'div[lgGlassTabs]', rows: TABS_PROPS },
    { type: 'p', text: 'One of the `options`:' },
    { type: 'items', of: 'GlassTabOption', rows: TAB_OPTION },
    { type: 'props', of: 'GlassTabPanel', selector: 'div[lgGlassTabPanel]', rows: TAB_PANEL_PROPS },
    { type: 'h', text: 'Accessibility' },
    {
      type: 'list',
      items: [
        'It is a `tablist` with a `tab` for each option, and each panel is a `tabpanel` that has its tab as its name. Give the tabs an `aria-label` that says what they choose.',
        'Tab goes to the chosen tab and then on to its panel. The arrow keys, Home and End move between the tabs, and past the last one comes the first.',
        'Arrow keys choose at once. For panels that take time to load, set `activation` to `manual`: then Enter or Space chooses.',
        'Under reduced motion the pill is at its new place at once.',
      ],
    },
  ],
}
