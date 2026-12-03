import type { Horse } from '../data/kone'

/**
 * Stav seznamky: koho už uživatelka viděla a s kým má shodu.
 * Ukládáme jen `id`, koně samotné bereme vždy čerstvě z dat.
 */
export interface StadoState {
  /** Koně, o kterých už rozhodla (v pořadí rozhodnutí). */
  seen: string[]
  /** Shody (v pořadí, jak vznikly). Při „začít znovu“ zůstávají. */
  matches: string[]
}

export const STORAGE_KEY = 'konicek:stado:v1'

export const initialState: StadoState = { seen: [], matches: [] }

/** Shoda nastane, když dám ♥ koni, kterému se líbím taky. */
export function isMatch(horse: Horse, liked: boolean): boolean {
  return liked && horse.likesYou
}

/** Zapíše rozhodnutí. O už viděném koni podruhé nerozhoduje. */
export function decide(state: StadoState, horse: Horse, liked: boolean): StadoState {
  if (state.seen.includes(horse.id)) return state

  const matches =
    isMatch(horse, liked) && !state.matches.includes(horse.id)
      ? [...state.matches, horse.id]
      : state.matches

  return { seen: [...state.seen, horse.id], matches }
}

/** Koně, o kterých se ještě nerozhodlo, v pořadí z dat. */
export function remainingHorses(horses: Horse[], state: StadoState): Horse[] {
  return horses.filter((h) => !state.seen.includes(h.id))
}

/** Koně, se kterými je shoda, v pořadí, jak shody vznikaly. */
export function matchedHorses(horses: Horse[], state: StadoState): Horse[] {
  return state.matches.flatMap((id) => horses.find((h) => h.id === id) ?? [])
}

/** Začít znovu: projedeme koně od začátku, ale shody si necháme. */
export function restart(state: StadoState): StadoState {
  return { seen: [], matches: state.matches }
}

// --- Paměť v localStorage -------------------------------------------------------------

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((v) => typeof v === 'string')

/**
 * Načte uložený stav. Při chybě (žádná data, rozbitý JSON, zakázané úložiště)
 * vrátí prázdný stav, aplikace nesmí spadnout. Neznámé `id` zahodí.
 */
export function loadState(
  storage: Pick<Storage, 'getItem'> | undefined,
  horses: Horse[],
): StadoState {
  try {
    const raw = storage?.getItem(STORAGE_KEY)
    if (!raw) return initialState

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return initialState

    const { seen, matches } = parsed as Record<string, unknown>
    if (!isStringArray(seen) || !isStringArray(matches)) return initialState

    const known = new Set(horses.map((h) => h.id))
    const clean = (ids: string[]) => [...new Set(ids)].filter((id) => known.has(id))
    return { seen: clean(seen), matches: clean(matches) }
  } catch {
    return initialState
  }
}

/** Uloží stav. Když úložiště nejde (anonymní režim, plný disk), tiše to vzdá. */
export function saveState(storage: Pick<Storage, 'setItem'> | undefined, state: StadoState) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Bez paměti se dá žít, jen se po obnovení začne od začátku.
  }
}
