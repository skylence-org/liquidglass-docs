import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassCounter, GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const LOCALES = ['en-US', 'de-DE', 'fr-FR']

const FORMATS: Record<string, Intl.NumberFormatOptions> = {
  Currency: { style: 'currency', currency: 'EUR' },
  Compact: { notation: 'compact' },
  Distance: { style: 'unit', unit: 'kilometer' },
}

const LOCALE_OPTIONS = LOCALES.map((name) => ({ value: name, label: name }))
const FORMAT_OPTIONS = Object.keys(FORMATS).map((name) => ({ value: name, label: name }))

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// The number is written with Intl.NumberFormat: `locales` is the language and `format` its options. The
// separators and the symbols are on the drums too. Pass `locales` to write the same text on the server and
// in the browser.
export function CounterFormatDemo(): ReactNode {
  const [amount, setAmount] = useState(1_234_567.5)
  const [locale, setLocale] = useState('en-US')
  const [format, setFormat] = useState('Currency')
  return (
    <DemoScene className="flex-col gap-5 p-6">
      {(scene) => (
        <>
          <GlassCounter
            value={amount}
            locales={locale}
            format={FORMATS[format]}
            className="text-3xl font-semibold text-foreground"
          />
          <GlassTabs aria-label="Locale" size="sm" options={LOCALE_OPTIONS} value={locale} onValueChange={setLocale} />
          <GlassTabs aria-label="Format" size="sm" options={FORMAT_OPTIONS} value={format} onValueChange={setFormat} />
          <GlassButton
            backdrop={scene}
            onClick={() => {
              setAmount(amount + 500_000)
            }}
          >
            Add 500,000
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
