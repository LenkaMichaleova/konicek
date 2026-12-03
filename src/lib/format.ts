const cislo = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 1 })
const mnozne = new Intl.PluralRules('cs-CZ')

/** Číslo po česku: `3 200`, `0,2`. */
export function formatNumber(value: number): string {
  return cislo.format(value)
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
  const tvar = { one: 'rok', few: 'roky' }[mnozne.select(years) as string] ?? 'let'
  return `${formatNumber(years)} ${tvar}`
}
