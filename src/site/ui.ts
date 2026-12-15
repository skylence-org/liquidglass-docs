// Site chrome strings and addresses. Docs text lives in src/docs/content.ts.

/** The library's repository. */
export const REPO_URL = 'https://github.com/skylence-org/liquidglass'
/** localStorage key of an explicit theme choice. */
export const THEME_KEY = 'liquidglass-theme'

export const UI = {
  nav: {
    docs: 'Docs',
    overview: 'Overview',
    overviewDescription: 'Every page of the docs, in one list.',
    github: 'GitHub',
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    primary: 'Primary',
    home: 'liquidglass home',
  },
  theme: { label: 'Toggle theme' },
  code: { copy: 'Copy', copied: 'Copied' },
  docs: {
    title: 'Docs',
    description: 'How liquidglass draws glass, and how to put it on a page.',
    pagination: 'Previous and next page',
    onThisPage: 'On this page',
    prev: 'Previous',
    next: 'Next',
    backToTop: 'Back to top',
    resources: 'Resources',
  },
  hero: {
    subtitle:
      'Liquid glass for the web: a CSS material for any element, with refraction drawn in SVG or WebGL2 where the browser can.',
    cta: 'Read the docs',
  },
  footer: {
    license: 'MIT licensed.',
    stack: 'CSS · SVG · WebGL2',
  },
  notFound: { title: 'Page not found', body: 'The page you are looking for does not exist.', home: 'Back to home' },
} as const
