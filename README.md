# liquidglass-docs

The docs site of [liquidglass](../liquidglass), built as Liquid Glass UI's site is: TanStack Start
with Nitro prerendering every page to static HTML, Tailwind 4 and React 19.

It reads the library from the checkout beside it (`../liquidglass`), from source, so the library
needs no build or publish first.

The site's chrome and styles are ported from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass)'s docs site (MIT, Copyright (c) 2026 Bilal Abdullah Gürşen); see NOTICE.

```sh
npm install
npm run dev     # local server
npm run check   # format, lint, type check, and the API tables against the library's types
npm run build   # static site in .output/public
```
