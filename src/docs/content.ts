// The single source of truth for the documentation. Plain data, no React: the site renders it,
// and vite.config.ts reads it to list the pages to prerender.

import { CORE, LINK, REACT, USAGE } from './samples.ts'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'code'; code: string; title?: string }
  /** A live example from src/docs/demos, shown with its own source unless `code` is false. */
  | { type: 'demo'; demo: DemoId; title?: string; code?: boolean }
  /** A component's props, as a table. */
  | { type: 'props'; rows: PropRow[] }

/** The live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DemoId = 'button-demo' | 'button-props' | 'button-link' | 'button-scrim' | 'button-corners'

/** One row of a component's API reference. */
export type PropRow = { name: string; type: string; default?: string; description: string }

export type DocGroup = 'start' | 'glass'

export type DocPage = {
  slug: string
  group: DocGroup
  title: string
  description: string
  blocks: Block[]
  /** A component that is planned but not built yet: the sidebar marks it Soon. */
  soon?: true
}

export const GROUPS: { id: DocGroup; title: string }[] = [
  { id: 'start', title: 'Get started' },
  { id: 'glass', title: 'Components' },
]

const h = (text: string): Block => ({ type: 'h', text })
const p = (text: string): Block => ({ type: 'p', text })

/** The components still to come, in the order Liquid Glass UI's docs list them: slug, title, what it is. */
const PLANNED: [slug: string, title: string, description: string][] = [
  [
    'action-button',
    'Action Button',
    'A button that runs its action in place and shows how it went: working, done or failed.',
  ],
  ['tabs', 'Tabs', 'A segmented control whose glass lens slides to the tab you pick.'],
  ['badge', 'Badge', 'A small glass label for a count or a status.'],
  [
    'slide-to-confirm',
    'Slide to Confirm',
    'A track you drag a glass thumb along to confirm, for actions that should not happen by accident.',
  ],
  ['card', 'Card', 'A frosted glass panel that holds content and keeps it readable over anything.'],
  ['slider', 'Slider', 'A range slider with a glass thumb.'],
  ['switch', 'Switch', 'An on and off switch with a glass knob.'],
  ['checkbox', 'Checkbox', 'A checkbox in glass.'],
  ['select', 'Select', 'A select whose list of options opens in glass.'],
  ['button-group', 'Button Group', 'Buttons that sit together on one strip of glass, like a toolbar.'],
  ['dropdown-menu', 'Dropdown Menu', 'A menu of actions that drops down from a glass button.'],
  ['popover', 'Popover', 'Floating glass content anchored to the element that opens it.'],
  ['menu', 'Menu', 'A menu of actions and choices on a glass surface.'],
  ['search', 'Search', 'A search field and its results, in glass.'],
  ['input', 'Input', 'A text field in glass that shows its error under it.'],
  ['dialog', 'Dialog', 'A modal glass pane, alerts included.'],
  ['accordion', 'Accordion', 'Sections of glass that open and close.'],
  ['toast', 'Toast', 'Short glass notices that stack at the edge of the screen.'],
  ['date-reel', 'Date Reel', 'A date and time input made of spinning wheels.'],
  ['sweep', 'Sweep', 'A page turn: a wave of colour that crosses the screen while the page changes behind it.'],
]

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
          '**webgl2**: pass `backdrop`, an image or a canvas under the glass, and the glass is drawn from it in WebGL2, in every engine that has WebGL2.',
        ],
      },
      h('The webgl2 look'),
      p(
        'The webgl2 tier draws the glass the way Liquid Glass UI draws its button glass. It runs the same fragment shader with the same values, so over the same backdrop the two match pixel for pixel.',
      ),
      p(
        'The backdrop is one the page passes in. liquidglass does not take a picture of the page by itself. Every glass on a page shares one WebGL context, and each backdrop is uploaded once, not on every frame.',
      ),
      h('Packages'),
      {
        type: 'list',
        items: [
          '`@skylence-ai/liquidglass`: the material, the tier detection and `createGlass`. It has no framework in it.',
          '`@skylence-ai/liquidglass-react`: `<Glass>`, a div of glass, `<GlassButton>`, a button of glass, and `useGlass` for glass on an element of your own.',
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
      p('Install the core, or the React package, which brings the core with it.'),
      {
        type: 'code',
        title: 'Terminal',
        code: 'npm install @skylence-ai/liquidglass\n# or, for React\nnpm install @skylence-ai/liquidglass-react',
      },
      h('The material'),
      p('Import the stylesheet once. Every element with `data-glass` then gets the frosted material, with no script.'),
      { type: 'code', title: 'main.ts', code: `import '@skylence-ai/liquidglass/glass.css'` },
      { type: 'code', title: 'index.html', code: '<div class="card" data-glass>Glass</div>' },
      h('Refraction'),
      p(
        '`createGlass` adds the best tier the browser can draw. Without `backdrop` that is the svg tier where it is drawn; with `backdrop` it is the webgl2 tier. Call `destroy` when the element goes away.',
      ),
      { type: 'code', title: 'main.ts', code: CORE },
      h('React'),
      p(
        '`<Glass>` renders a div with `data-glass` and calls `createGlass` after it mounts, so the server and the client render the same markup. `backdrop` takes an image, a canvas or a ref to one.',
      ),
      { type: 'code', title: 'hero.tsx', code: REACT },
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
      { type: 'code', title: 'player.tsx', code: USAGE },
      p(
        'Import `glass.css` once. It holds the button\'s sizes, layout and fallback look, so the button needs no Tailwind; your own classes override all of it. `type` is `"button"` unless you pass another, and `onClick`, `disabled`, `className` and every other attribute go to the `<button>`.',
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
        'Each row is one prop with its values next to each other. `tint` runs from 0 to 1 in quarter steps, each button over an orange disc so you can see how much of it still comes through. `size` goes from `sm` to `xl`, and `icon` sits before the label, after it, or alone in a round button that names itself with `aria-label`. One canvas under the whole example, painted with the stage colour, the discs and the row names, is the backdrop of every button.',
      ),
      { type: 'demo', demo: 'button-link', title: 'A link that looks like the button' },
      p(
        "Liquid Glass UI does this with `asChild`; here a plain `<a>` carries the button's data attributes and `useGlass` puts the glass on it, so it navigates as any link does.",
      ),
      { type: 'demo', demo: 'button-scrim', title: 'Clear glass on a coloured scene' },
      p(
        "The card is a canvas: four flat discs on dark blue, a black scrim at 35% over them, and the words on top. The glass bends all of it, so the buttons belong to the scene. The card's own background is dark, so both buttons get dark glass and white text in either theme, and their low `tint` (0.35 and 0.15) lets the colour through.",
      ),
      { type: 'demo', demo: 'button-corners', title: 'Corners of your own' },
      p(
        'A `rounded-2xl` class gives the button its corners, and the glass follows them: the rim, the light and the shadow. The ruled lines behind show it along the straight sides and around each corner.',
      ),
      h('API reference'),
      {
        type: 'props',
        rows: [
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: 'Height 32, 40, 48 or 64 px.',
          },
          { name: 'icon', type: 'ReactNode', description: 'An icon element, beside the label.' },
          {
            name: 'iconPosition',
            type: "'start' | 'end'",
            default: "'end'",
            description: 'Which side of the label the icon is on.',
          },
          {
            name: 'backdrop',
            type: 'image, canvas or a ref to one',
            description: 'What the glass draws from, on the webgl2 tier.',
          },
          {
            name: 'interactive',
            type: 'boolean',
            default: 'true',
            description: 'Swell under the mouse, grow and light up under a press.',
          },
          {
            name: 'tint',
            type: 'number',
            default: '0.6',
            description: "How much of the glass's own colour covers the backdrop: 0 is clear, 1 opaque.",
          },
          {
            name: 'refraction',
            type: 'number',
            description: "How far the very edge reads into the glass, in CSS pixels. Default: Liquid Glass UI's own.",
          },
          {
            name: 'live',
            type: 'boolean',
            default: 'false',
            description: 'Read the backdrop again on every frame, for a canvas that changes.',
          },
          {
            name: 'tier',
            type: "'css' | 'svg' | 'webgl2'",
            default: "'webgl2'",
            description: 'The highest tier to use.',
          },
          {
            name: '…rest',
            type: 'button attributes',
            description: 'Passed to the `<button>`: `onClick`, `disabled`, `type`, `className`, `ref` and the rest.',
          },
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
      { type: 'code', title: 'docs-link.tsx', code: LINK },
      {
        type: 'note',
        text: 'Not here yet, from Liquid Glass UI\'s GlassButton: tinted glass (`material="tinted"`), a label that changes letter by letter out of a blur, the pull of a held button, `tempo`, and `asChild` (use `useGlass` on your own element instead).',
      },
    ],
  },
  ...PLANNED.map(([slug, title, description]): DocPage => ({
    slug,
    group: 'glass',
    title,
    description,
    soon: true,
    blocks: [
      {
        type: 'note',
        text: 'Not built yet. This page holds its place in the docs; the component, its demo and its props come when it is ready.',
      },
    ],
  })),
]

export const pageBySlug = (slug: string): DocPage | undefined => PAGES.find((page) => page.slug === slug)

/** The page /docs itself shows, as Liquid Glass UI's docs do. */
export const INTRODUCTION = 'introduction'

/** Where a page lives: /docs for the Introduction, /docs/<slug> for the rest. */
export const pathOf = (page: DocPage): string => (page.slug === INTRODUCTION ? '/docs' : `/docs/${page.slug}`)
