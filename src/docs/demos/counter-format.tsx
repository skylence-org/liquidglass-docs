import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const LOCALES = ['en-US', 'de-DE', 'fr-FR']

const FORMATS: Record<string, Intl.NumberFormatOptions> = {
  Currency: { style: 'currency', currency: 'EUR' },
  Compact: { notation: 'compact' },
  Distance: { style: 'unit', unit: 'kilometer' },
}

function Choice({ name, on, choose }: { name: string; on: boolean; choose: () => void }): ReactNode {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={choose}
      className="h-8 cursor-pointer rounded-full bg-muted px-3 text-ui font-medium text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
    >
      {name}
    </button>
  )
}

// The number is written with Intl.NumberFormat: `locales` is the language and `format` its options. The
// separators and the symbols are on the drums too. Pass `locales` to write the same text on the server and
// in the browser.
export function CounterFormatDemo(): ReactNode {
  const [amount, setAmount] = useState(1_234_567.5)
  const [locale, setLocale] = useState('en-US')
  const [format, setFormat] = useState('Currency')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
      <GlassCounter
        value={amount}
        locales={locale}
        format={FORMATS[format]}
        className="text-3xl font-semibold text-foreground"
      />
      <div className="flex flex-wrap justify-center gap-2">
        {LOCALES.map((name) => (
          <Choice
            key={name}
            name={name}
            on={locale === name}
            choose={() => {
              setLocale(name)
            }}
          />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {Object.keys(FORMATS).map((name) => (
          <Choice
            key={name}
            name={name}
            on={format === name}
            choose={() => {
              setFormat(name)
            }}
          />
        ))}
        <button
          type="button"
          onClick={() => {
            setAmount(amount + 500_000)
          }}
          className="h-8 cursor-pointer rounded-full bg-foreground px-3 text-ui font-medium text-background"
        >
          Add 500,000
        </button>
      </div>
    </div>
  )
}
