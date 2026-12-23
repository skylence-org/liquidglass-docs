// The single source of truth for the documentation. Plain data, no React: the site renders it,
// and vite.config.ts reads it to list the pages to prerender.

import type { PropRow } from './api.ts'
import { BUTTON_PROPS } from './button-api.ts'
import { CARD_PAGE } from './card-page.ts'
import { CHECKBOX_PAGE, type CheckboxDemoId } from './checkbox-page.ts'
import { DISPLAY_PAGES, type DisplayDemoId } from './display-pages.ts'
import type { FrameworkId } from './frameworks.ts'
import { CORE, LINK, USAGE } from './samples.ts'
import { SLIDER_PAGE, type SliderDemoId } from './slider-page.ts'
import { SWEEP_PAGE, type SweepDemoId } from './sweep-page.ts'
import { SWITCH_PAGE, type SwitchDemoId } from './switch-page.ts'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'note'; text: string }
  /** Code, with the same sample in the other frameworks when `port` names its files (src/docs/ports/<framework>/<port>.*). */
  | { type: 'code'; code: string; title?: string; port?: PortId }
  /** The install steps of each framework, behind its tabs. */
  | { type: 'install' }
  /** The five frameworks, each with its package. */
  | { type: 'frameworks' }
  /** A live example from src/docs/demos, shown with its own source unless `code` is false. `only` names the frameworks it has a sample in, when that is not all five. `quick` puts the Quick switch (the page's tempo) in its header. */
  | { type: 'demo'; demo: DemoId; title?: string; code?: boolean; only?: FrameworkId[]; quick?: true }
  /**
   * The props of the component `of`, as a table that follows the framework picked. `selector` is what it goes on in
   * Angular.
   */
  | { type: 'props'; of: string; rows: PropRow[]; selector: string; like?: 'GlassButton' }
  /** The fields of `of`, a type of the core: the same in every framework. */
  | { type: 'fields'; of: string; rows: PropRow[] }
  /** The fields of `of`, a type that each of the five packages exports as its own: what a prop holds a list of. */
  | { type: 'items'; of: string; rows: PropRow[] }

/** The live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DemoId =
  | 'button-demo'
  | 'button-props'
  | 'button-link'
  | 'button-scrim'
  | 'button-corners'
  | 'button-tinted'
  | 'button-pull'
  | 'card-basic'
  | 'card-widgets'
  | SwitchDemoId
  | SliderDemoId
  | CheckboxDemoId
  | SweepDemoId
  | DisplayDemoId

/** A code sample that has a file in each framework, besides the demos' own. */
export type PortId = DemoId | 'hero' | 'player' | 'docs-link' | 'widget'

export type DocGroup = 'start' | 'glass'

export type DocPage = {
  slug: string
  group: DocGroup
  title: string
  description: string
  blocks: Block[]
}

export const GROUPS: { id: DocGroup; title: string }[] = [
  { id: 'start', title: 'Get started' },
  { id: 'glass', title: 'Components' },
]

const h = (text: string): Block => ({ type: 'h', text })
const p = (text: string): Block => ({ type: 'p', text })

export const PAGES: DocPage[] = [
  {
    slug: 'introduction',
    group: 'start',
    title: 'Introduction',
    description: 'What liquidglass is, and the three ways it draws glass.',
    blocks: [
      p(
        'liquidglass is liquid glass for the web. It starts as a CSS material you can put on any element, and adds refraction on top where the browser can draw it.',
      ),
      // As on Liquid Glass UI's Introduction: the demo alone, its code is on its own page.
      { type: 'demo', demo: 'button-demo', code: false },
      h('CSS first'),
      p(
        '`@skylence-ai/liquidglass/glass.css` gives any element with `data-glass` a frosted material from CSS alone, before any script runs. It sits in the `components` cascade layer with no specificity, so your own classes and Tailwind utilities override it in any load order.',
      ),
      p(
        'Dark mode, reduced transparency, more contrast and forced colours are states of the material. The opaque states follow the page theme.',
      ),
      h('Refraction tiers'),
      p(
        '`createGlass(element)` adds refraction on top of the material. Which tier the element gets depends on the browser and on what you pass in:',
      ),
      {
        type: 'list',
        items: [
          '**css**: the frosted material alone. This is what a browser gets when it can draw neither of the tiers below.',
          '**svg**: a bent rim drawn by an SVG displacement filter inside `backdrop-filter`. Only Chromium-family browsers draw it; Safari and Firefox keep the frosted material.',
          '**webgl2**: pass `backdrop`, such as an image or a canvas under the glass, and the glass is drawn from it in WebGL2, in every engine that has WebGL2.',
        ],
      },
      h('The webgl2 look'),
      p(
        'The webgl2 tier draws the glass the way Liquid Glass UI draws its button glass. It runs the same fragment shader with the same values, so over the same backdrop the two match pixel for pixel.',
      ),
      p(
        'With an image or a canvas as `backdrop`, the glass shows that and nothing else. `backdrop` can also be a CSS selector: the glass then paints its own picture of what the page holds behind it, inside the closest ancestor that matches, and paints it again when that content changes, for as long as the glass is on screen. It cannot follow a video or a canvas of yours that way; pass those as the `backdrop` themselves, or add `live`.',
      ),
      p(
        'Every glass on a page shares one WebGL context, and a backdrop is uploaded when it changes, not on every frame, unless you ask for that with `live`. Glass that a CSS transition or animation moves shows what lies behind it all the way.',
      ),
      h('Packages'),
      p(
        'One core with no framework in it, and a package for each of five frameworks. The glass is drawn by the core, so it looks the same in all of them.',
      ),
      { type: 'frameworks' },
      {
        type: 'list',
        items: [
          '`@skylence-ai/liquidglass`: the material, the tier detection and `createGlass`. It has no framework in it.',
          '`@skylence-ai/liquidglass-react`: `<Glass>`, a div of glass, a component for each page under Components, such as `<GlassButton>`, and `useGlass` for glass on an element of your own.',
          '`@skylence-ai/liquidglass-vue`: the same components for Vue 3.5, with `v-model` on the controls and on what opens, and `useGlass`.',
          '`@skylence-ai/liquidglass-svelte`: the same components for Svelte 5, with `bind:` on the controls and on what opens, and the `glass` attachment for an element of your own.',
          '`@skylence-ai/liquidglass-solid`: the same components for Solid 1.9, with the props of the React ones, and `useGlass`.',
          '`@skylence-ai/liquidglass-angular`: `<lg-glass>`, the `lgGlass` directive, and standalone components for Angular 22 that go on plain elements, such as `<button lgGlassButton>` and `<span lgGlassSwitch>`. The form controls work with `@angular/forms`.',
        ],
      },
    ],
  },
  {
    slug: 'installation',
    group: 'start',
    title: 'Installation',
    description: 'Install the packages from npm and import the material.',
    blocks: [
      p(
        'Install the package for your framework. It brings the core with it. Your pick sets the code tabs on every page of the docs.',
      ),
      h('Install'),
      { type: 'install' },
      h('Without a framework'),
      p(
        'The core on its own has no framework in it and works on any element. The [Astro app](https://github.com/skylence-org/liquidglass/tree/main/examples/astro) uses it in plain scripts.',
      ),
      { type: 'code', title: 'terminal', code: 'npm install @skylence-ai/liquidglass' },
      h('The material'),
      p('Import the stylesheet once. Every element with `data-glass` then gets the frosted material, with no script.'),
      { type: 'code', title: 'main.ts', code: `import '@skylence-ai/liquidglass/glass.css'` },
      { type: 'code', title: 'index.html', code: '<div class="card" data-glass>Glass</div>' },
      h('Refraction'),
      p(
        '`createGlass` adds the best tier the browser can draw. Without `backdrop` that is the svg tier where it is drawn; with `backdrop` it is the webgl2 tier. Call `destroy` when the element goes away.',
      ),
      { type: 'code', title: 'main.ts', code: CORE },
      h('In a framework'),
      p(
        "Each package's `Glass` renders an element with `data-glass` (a div, and `<lg-glass>` in Angular) and calls `createGlass` after it mounts, so the server and the client render the same markup. `backdrop` takes an image or a canvas, or what your framework holds one in: a ref, a template reference or a bound element. It also takes a CSS selector.",
      ),
      h('Example apps'),
      p(
        'The library has an app for each framework, with server rendering and the components of these docs on a few pages: [Next.js](https://github.com/skylence-org/liquidglass/tree/main/examples/next), [Nuxt](https://github.com/skylence-org/liquidglass/tree/main/examples/nuxt), [SvelteKit](https://github.com/skylence-org/liquidglass/tree/main/examples/sveltekit), [SolidStart](https://github.com/skylence-org/liquidglass/tree/main/examples/solidstart) and [Angular](https://github.com/skylence-org/liquidglass/tree/main/examples/angular). There is one for [Astro](https://github.com/skylence-org/liquidglass/tree/main/examples/astro) too, with the core in plain scripts and React islands.',
      ),
    ],
  },
  {
    slug: 'button',
    group: 'glass',
    title: 'Button',
    description: 'A button made of glass. It swells under the pointer and bends the backdrop behind it.',
    blocks: [
      p(
        "`GlassButton` is a real `<button>` that is the glass itself. Over a backdrop you pass in, and where WebGL2 is available, it bends that backdrop at its rim, lights its rim and casts its shadow, drawn by the same shader as Liquid Glass UI's GlassButton, and it swells under the mouse and grows when pressed. Elsewhere it keeps the look Liquid Glass UI's button has before its glass draws.",
      ),
      { type: 'demo', demo: 'button-demo' },
      h('Usage'),
      { type: 'code', title: 'player.tsx', code: USAGE, port: 'player' },
      p(
        'Import `glass.css` once. It holds the button\'s sizes, layout and fallback look, so the button needs no Tailwind; your own classes override all of it. `type` is `"button"` unless you pass another, and `disabled`, `aria-label`, your class and every other attribute go to the `<button>`.',
      ),
      h('Sizes'),
      p(
        '`size` is `sm`, `md`, `lg` or `xl`: 32, 40, 48 or 64 px high, with the padding, gap, type size and icon size of each. `md` is the default. It is a pill unless you give it corners of your own: a `rounded-*` class, or `border-radius` in a class of yours, and the glass takes them.',
      ),
      h('Icons'),
      p(
        "`icon` takes any element, such as a Hugeicons or Lucide icon. It sits after the label unless `iconPosition` is `start`, and an `svg` inside the button gets the size that goes with the button's size. An icon-only button needs an `aria-label`.",
      ),
      h('Backdrop'),
      p(
        'The glass draws only what you pass as `backdrop`: an image or a canvas under it, or a ref to one, read when the button mounts. Page content between the backdrop and the button does not show through. Pass `live` when the canvas keeps changing. With no backdrop, or no WebGL2, the button keeps its fallback look: a thin border, a 60% white fill (10% in the dark), a blur and a small shadow. Chromium also bends its rim there, through an SVG filter (the svg tier); `tier="css"` leaves that out.',
      ),
      p(
        'Once the glass draws, the button sets `data-glass-tone` to `light` or `dark`, and its text turns dark or white with it.',
      ),
      h('Examples'),
      { type: 'demo', demo: 'button-props', title: 'The props, row by row' },
      p(
        'Each row tries one prop at several values. `material` is clear or tinted: the tinted buttons take their colour from a background class and need no backdrop. `tint`, for clear glass, runs from 0 to 1 in quarter steps, each button over an orange disc so you can see how much of it still comes through. `size` goes from `sm` to `xl`, and `icon` sits before the label, after it, or alone in a round button that names itself with `aria-label`. `pull` is on unless you turn it off. One canvas under the whole example, painted with the stage colour, the discs and the row names, is the backdrop of every clear button.',
      ),
      { type: 'demo', demo: 'button-link', title: 'A link that looks like the button' },
      p(
        'Liquid Glass UI does this with `asChild`; here a plain `<a>` carries the button\'s data attributes, `data-glass-material="tinted"` and a violet background class, and `useGlass` puts the glass on it, so it navigates as any link does. The canvas holds only the two lines of text.',
      ),
      { type: 'demo', demo: 'button-scrim', title: 'Clear glass on a coloured scene' },
      p(
        "The card is a canvas: four flat discs on dark blue, a black scrim at 35% over them, and the words on top. The glass bends every layer of it. The card's own background is dark, so both buttons get dark glass and white text in either theme, and their low `tint` (0.35 and 0.15) lets the colour through.",
      ),
      { type: 'demo', demo: 'button-corners', title: 'Corners of your own' },
      p(
        'Give the button a `rounded-2xl` class and the glass is drawn to that radius, rim light and drop shadow included, whether it is clear or tinted. Behind the clear one, evenly ruled lines make the bend easy to follow along the straight edges and through the turns.',
      ),
      { type: 'demo', demo: 'button-tinted', title: 'Tinted glass' },
      p(
        '`material="tinted"` makes the glass out of the button\'s own background class, then adds the light and the shadow. It draws no backdrop, so the colour is all you pass. Any class that sets a background works: a brand colour, a destructive red, or white with a border. Text colour is yours too.',
      ),
      { type: 'demo', demo: 'button-pull', title: 'Hold and drag (pull)' },
      p(
        'Press a button and drag: it follows the pointer a little way, stretches along the pull and thins across it, then swings back when you let go. A press that does not move is a click as ever, the keys move nothing, and under reduced motion nothing is pulled. The two round buttons follow from the point you pressed; the wide one waits until the pointer is past its edge. The ruler is plain canvas, there to read the stretch against. Turn `pull` off to keep a button still.',
      ),
      h('API reference'),
      { type: 'props', of: 'GlassButton', selector: 'button[lgGlassButton]', rows: BUTTON_PROPS },
      h('In your framework'),
      p('The props are the same in every package; a framework only spells some of them its own way.'),
      {
        type: 'list',
        items: [
          '**Vue**: `icon` is the `icon` slot and the label is the default slot. `iconPosition` is `icon-position` in a template, a number is bound with a colon (`:tint="0.3"`), and `class` and `@click` go to the button.',
          '**Svelte**: `icon` is a snippet (`{#snippet icon()}`), `onclick` is the event and `class` the class. `backdrop` is the element, so hold it in a `$state` set with `bind:this`. `bind:ref` gives you the button.',
          "**Solid**: the props are React's, but the class is `class` and a ref is a `let` variable given to `ref`. `icon` is JSX, and `backdrop` is the element or a function that returns it.",
          '**Angular**: the button is a real `<button lgGlassButton>`. The icon is a child with `lgIcon`, a number is bound with brackets (`[tint]="0.3"`), `backdrop` takes a template reference, and `(click)` is the event. `useGlass` is the `lgGlass` directive.',
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A native `<button>`: focus, Enter, Space, `disabled` and forms work as they always do.',
          'Holding Space or Enter on the focused button lights its glass as a press does, until the key is up. A disabled button never lights or swells, and one that disables itself when clicked lets go of its hover and press.',
          'The glass canvas is `aria-hidden`; only your label is announced.',
          'Under reduced motion it does not swell, and the light under a press comes and goes at once.',
        ],
      },
      h('On a link'),
      p(
        'For a link that looks like the button, such as a router `Link`, give your element `data-glass`, `data-glass-button` and `data-glass-size`, and put the glass on it with `useGlass`.',
      ),
      { type: 'code', title: 'docs-link.tsx', code: LINK, port: 'docs-link' },
      {
        type: 'note',
        text: "Not here yet, from Liquid Glass UI's GlassButton: a label that changes letter by letter out of a blur, and `asChild` (use `useGlass` on your own element instead).",
      },
    ],
  },
  CARD_PAGE,
  SWITCH_PAGE,
  SLIDER_PAGE,
  CHECKBOX_PAGE,
  SWEEP_PAGE,
  ...DISPLAY_PAGES,
]

export const pageBySlug = (slug: string): DocPage | undefined => PAGES.find((page) => page.slug === slug)

/** The page /docs itself shows, as Liquid Glass UI's docs do. */
export const INTRODUCTION = 'introduction'

/** Where a page lives: /docs for the Introduction, /docs/<slug> for the rest. */
export const pathOf = (page: DocPage): string => (page.slug === INTRODUCTION ? '/docs' : `/docs/${page.slug}`)
