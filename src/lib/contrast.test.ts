import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Hlídá kontrast barev z palety v src/index.css podle WCAG 2.2 AA.
// Když změníš barvu v @theme, tenhle test řekne, jestli je text pořád čitelný.

const css = readFileSync(new URL('../index.css', import.meta.url), 'utf8')
const barvy = Object.fromEntries(
  [...css.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, jmeno, hex]) => [jmeno, hex]),
)
barvy.white = '#ffffff'

function jas(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function kontrast(a: string, b: string): number {
  const [svetlejsi, tmavsi] = [jas(barvy[a]), jas(barvy[b])].sort((x, y) => y - x)
  return (svetlejsi + 0.05) / (tmavsi + 0.05)
}

// [popis, popředí, pozadí, minimum]: 4,5 pro text, 3 pro ikony, obrysy a fokus.
const dvojice: [string, string, string, number][] = [
  ['text na pozadí stránky', 'kopyto-900', 'seno-100', 4.5],
  ['podtitulky na pozadí', 'kopyto-700', 'seno-100', 4.5],
  ['podtitulky na kartě', 'kopyto-700', 'seno-50', 4.5],
  ['bio na kartě', 'kopyto-800', 'seno-50', 4.5],
  ['štítky zájmů', 'kopyto-900', 'seno-200', 4.5],
  ['text hlavních tlačítek', 'kopyto-900', 'mrkev-500', 4.5],
  ['text tlačítek při najetí', 'kopyto-900', 'mrkev-400', 4.5],
  ['„TY“ v okně shody', 'kopyto-900', 'mrkev-400', 4.5],
  ['odkaz při najetí', 'mrkev-700', 'seno-100', 4.5],
  ['razítko ANO', 'mrkev-700', 'white', 4.5],
  ['rámeček fokusu na pozadí', 'mrkev-700', 'seno-100', 3],
  ['rámeček fokusu na kartě', 'mrkev-700', 'seno-50', 3],
  ['obrys srdce na tlačítku', 'kopyto-900', 'mrkev-500', 3],
]

describe('kontrast barev (WCAG AA)', () => {
  it('paleta se z index.css načetla', () => {
    expect(Object.keys(barvy).length).toBeGreaterThan(5)
  })

  it.each(dvojice)('%s: %s na %s ≥ %d : 1', (_, popredi, pozadi, minimum) => {
    expect(barvy[popredi], popredi).toBeDefined()
    expect(barvy[pozadi], pozadi).toBeDefined()
    expect(kontrast(popredi, pozadi)).toBeGreaterThanOrEqual(minimum)
  })
})
