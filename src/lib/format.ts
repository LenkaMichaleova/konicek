const cislo = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 1 })
const mnozne = new Intl.PluralRules('cs-CZ')

/** Číslo po česku: `3 200`, `0,2`. */
export function formatNumber(value: number): string {
  return cislo.format(value)
}

/** Číslo se správným tvarem slova: `plural(3, 'rok', 'roky', 'let')` → „3 roky“. */
export function plural(count: number, one: string, few: string, many: string): string {
  const tvar = { one, few }[mnozne.select(count) as string] ?? many
  return `${formatNumber(count)} ${tvar}`
}

/** Vzdálenost od uživatelky: pod 1 km v metrech, jinak v km. */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${formatNumber(Math.round(km * 1000))} m od tebe`
  }
  return `${formatNumber(km)} km od tebe`
}

/** Věk se správným tvarem slova: 1 rok, 3 roky, 6 let. Hodí se pro čtečky obrazovky. */
export function formatAge(years: number): string {
  return plural(years, 'rok', 'roky', 'let')
}
