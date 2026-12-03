import { describe, expect, it } from 'vitest'
import { formatAge, formatDistance, formatNumber, plural } from './format'

// Intl v češtině odděluje tisíce nezlomitelnou mezerou; pro čitelnost testů ji nahradíme obyčejnou.
const s = (text: string) => text.replace(/\u00a0/g, ' ')

describe('formatNumber', () => {
  it('odděluje tisíce a používá desetinnou čárku', () => {
    expect(s(formatNumber(3200))).toBe('3 200')
    expect(formatNumber(0.2)).toBe('0,2')
  })
})

describe('formatDistance', () => {
  it('pod jeden kilometr píše metry', () => {
    expect(formatDistance(0.2)).toBe('200 m od tebe')
  })

  it('jinak píše kilometry', () => {
    expect(formatDistance(3)).toBe('3 km od tebe')
    expect(s(formatDistance(1840))).toBe('1 840 km od tebe')
  })
})

describe('formatAge', () => {
  it.each([
    [1, '1 rok'],
    [2, '2 roky'],
    [4, '4 roky'],
    [5, '5 let'],
    [14, '14 let'],
    [3200, '3 200 let'],
  ])('%i → %s', (roky, ocekavano) => {
    expect(s(formatAge(roky))).toBe(ocekavano)
  })
})

describe('plural', () => {
  it.each([
    [0, '0 shod'],
    [1, '1 shodu'],
    [2, '2 shody'],
    [4, '4 shody'],
    [5, '5 shod'],
    [12, '12 shod'],
  ])('%i → %s', (pocet, ocekavano) => {
    expect(plural(pocet, 'shodu', 'shody', 'shod')).toBe(ocekavano)
  })
})
