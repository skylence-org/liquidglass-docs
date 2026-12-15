// The single source of truth for the documentation. Plain data, no React: the site renders it,
// and vite.config.ts reads it to list the pages to prerender.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'code'; code: string; title?: string }
  /** A live example from src/docs/demos, shown with its own source. */
  | { type: 'demo'; demo: DemoId; code?: boolean }

/** The live examples, by the file they are in (src/docs/demos/<id>.tsx). */
export type DemoId = 'button-demo'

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

const CORE = `import '@skylence-ai/liquidglass/glass.css'
import { createGlass } from '@skylence-ai/liquidglass'

const card = document.querySelector<HTMLElement>('.card')
const photo = document.querySelector<HTMLImageElement>('img.backdrop')

if (card && photo) {
  // The webgl2 tier, drawn from the image under the glass.
  const glass = createGlass(card, { backdrop: photo })

  // When the card goes away:
  glass.destroy()
}`

const REACT = `import '@skylence-ai/liquidglass/glass.css'
import { Glass } from '@skylence-ai/liquidglass-react'
import { useRef } from 'react'

export function Hero() {
  const photo = useRef<HTMLImageElement>(null)
  return (
    <div className="relative">
      <img ref={photo} src="/hero.jpg" alt="" />
      <Glass backdrop={photo} className="absolute inset-x-6 bottom-6 rounded-3xl p-6">
        Glass over the photo.
      </Glass>
    </div>
  )
}`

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
          '`@skylence-ai/liquidglass-react`: `<Glass>`, a div of glass that calls `createGlass` once it has mounted.',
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
    description: "Liquid Glass UI's button glass, over a backdrop you pass in.",
    blocks: [
      p(
        'A pill of clear glass over a canvas. Where WebGL2 is available it bends the backdrop at its rim, tints it, lights its rim and casts its shadow, drawn by the same shader as Liquid Glass UI, so the two match pixel for pixel. Elsewhere it is the CSS material.',
      ),
      { type: 'demo', demo: 'button-demo' },
      h('Backdrop'),
      p(
        'The glass draws only what you pass as `backdrop`: an image or a canvas under it, or a ref to one. Page content between the backdrop and the glass does not show through. Pass `live` when the canvas keeps changing, so it is read again on every frame.',
      ),
      h('Props'),
      {
        type: 'list',
        items: [
          '`backdrop`: the image or canvas under the glass, or a ref to it. Read when the glass mounts.',
          '`live`: read the backdrop again on every frame. Default false.',
          "`refraction`: how far the very edge reads into the glass, in CSS pixels. Default: the kit's own.",
          '`tier`: the highest tier to use (`css`, `svg` or `webgl2`).',
          'Everything else goes to the `div`, `className` and `children` included.',
        ],
      },
      {
        type: 'note',
        text: 'This is the look. A press does not light it or make it swell yet, and the glass is a `div`: put a `<button>` inside it, or wait for the Button component, which brings the keyboard, focus and the press.',
      },
    ],
  },
]

export const pageBySlug = (slug: string): DocPage | undefined => PAGES.find((page) => page.slug === slug)

/** The page /docs itself shows, as Liquid Glass UI's docs do. */
export const INTRODUCTION = 'introduction'

/** Where a page lives: /docs for the Introduction, /docs/<slug> for the rest. */
export const pathOf = (page: DocPage): string => (page.slug === INTRODUCTION ? '/docs' : `/docs/${page.slug}`)
