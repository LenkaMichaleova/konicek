import { describe, expect, it } from 'vitest'
import type { Horse } from '../data/kone'
import {
  STORAGE_KEY,
  decide,
  initialState,
  isMatch,
  loadState,
  matchedHorses,
  remainingHorses,
  restart,
  saveState,
} from './stado'

const kun = (id: string, likesYou: boolean): Horse => ({
  id,
  name: id,
  age: 5,
  breed: 'Testovací kůň',
  distanceKm: 1,
  likesYou,
  bio: 'Íhaha.',
  interests: ['testy'],
  photo: `kone/${id}.svg`,
})

const bara = kun('bara', true)
const pepik = kun('pepik', false)
const trojan = kun('trojan', true)
const stado = [bara, pepik, trojan]

/** Úložiště v paměti místo localStorage. */
function fakeStorage(initial: Record<string, string> = {}) {
  const data = { ...initial }
  return {
    data,
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value
    },
  }
}

describe('isMatch', () => {
  it('shoda jen když dám ♥ a kůň mě má taky rád', () => {
    expect(isMatch(bara, true)).toBe(true)
    expect(isMatch(bara, false)).toBe(false)
    expect(isMatch(pepik, true)).toBe(false)
    expect(isMatch(pepik, false)).toBe(false)
  })
})

describe('decide', () => {
  it('♥ koni, který mě má rád, vytvoří shodu', () => {
    const s = decide(initialState, bara, true)
    expect(s).toEqual({ seen: ['bara'], matches: ['bara'] })
  })

  it('♥ koni, který mě rád nemá, shodu nevytvoří', () => {
    expect(decide(initialState, pepik, true)).toEqual({ seen: ['pepik'], matches: [] })
  })

  it('✕ shodu nikdy nevytvoří', () => {
    expect(decide(initialState, bara, false)).toEqual({ seen: ['bara'], matches: [] })
  })

  it('o už viděném koni podruhé nerozhoduje', () => {
    const s = decide(initialState, bara, false)
    expect(decide(s, bara, true)).toBe(s)
  })

  it('nemění původní stav', () => {
    const before = structuredClone(initialState)
    decide(initialState, bara, true)
    expect(initialState).toEqual(before)
  })
})

describe('remainingHorses a matchedHorses', () => {
  it('vrací koně, o kterých se ještě nerozhodlo, v pořadí z dat', () => {
    const s = decide(initialState, pepik, false)
    expect(remainingHorses(stado, s).map((h) => h.id)).toEqual(['bara', 'trojan'])
  })

  it('když jsou všichni rozhodnutí, nezbývá nikdo', () => {
    const s = stado.reduce((acc, h) => decide(acc, h, true), initialState)
    expect(remainingHorses(stado, s)).toEqual([])
  })

  it('shody vrací v pořadí, jak vznikaly', () => {
    let s = decide(initialState, trojan, true)
    s = decide(s, bara, true)
    expect(matchedHorses(stado, s).map((h) => h.id)).toEqual(['trojan', 'bara'])
  })

  it('shody s koněm, který z dat zmizel, přeskočí', () => {
    expect(matchedHorses(stado, { seen: [], matches: ['duch', 'bara'] })).toEqual([bara])
  })
})

describe('restart', () => {
  it('vynuluje viděné koně, ale shody nechá', () => {
    let s = decide(initialState, bara, true)
    s = decide(s, pepik, false)
    expect(restart(s)).toEqual({ seen: [], matches: ['bara'] })
  })

  it('po restartu se shoda se stejným koněm nezdvojí', () => {
    const s = decide(restart(decide(initialState, bara, true)), bara, true)
    expect(s.matches).toEqual(['bara'])
  })
})

describe('loadState a saveState', () => {
  it('co se uloží, to se načte', () => {
    const storage = fakeStorage()
    const s = decide(decide(initialState, bara, true), pepik, false)
    saveState(storage, s)
    expect(loadState(storage, stado)).toEqual(s)
  })

  it('bez uložených dat vrátí prázdný stav', () => {
    expect(loadState(fakeStorage(), stado)).toEqual(initialState)
  })

  it('bez úložiště (např. zakázané) vrátí prázdný stav a nespadne', () => {
    expect(loadState(undefined, stado)).toEqual(initialState)
    expect(() => saveState(undefined, initialState)).not.toThrow()
  })

  it.each([
    ['rozbitý JSON', '{nejsem json'],
    ['null', 'null'],
    ['číslo', '42'],
    ['špatné typy', JSON.stringify({ seen: 'bara', matches: [] })],
    ['čísla místo id', JSON.stringify({ seen: [1, 2], matches: [] })],
  ])('rozbitá data (%s) → prázdný stav', (_, raw) => {
    expect(loadState(fakeStorage({ [STORAGE_KEY]: raw }), stado)).toEqual(initialState)
  })

  it('zahodí neznámé koně a duplicity', () => {
    const raw = JSON.stringify({ seen: ['bara', 'duch', 'bara'], matches: ['duch', 'bara'] })
    expect(loadState(fakeStorage({ [STORAGE_KEY]: raw }), stado)).toEqual({
      seen: ['bara'],
      matches: ['bara'],
    })
  })

  it('když zápis selže (plné úložiště), nespadne', () => {
    const storage = {
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    expect(() => saveState(storage, initialState)).not.toThrow()
  })
})
