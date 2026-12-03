/** Tah delší než tohle (px) se počítá jako rozhodnutí. */
export const PRAH_VZDALENOST = 110
/** Rychlé švihnutí (px/s) se počítá i na kratší vzdálenost… */
export const PRAH_RYCHLOST = 600
/** …ale aspoň takhle daleko (px), ať karta neodletí po drobném cuknutí. */
export const MIN_SVIHNUTI = 40

/**
 * Vyhodnotí puštění karty: `true` = ano (doprava), `false` = ne (doleva),
 * `null` = nic, karta se vrátí zpátky.
 */
export function swipeDecision(offsetX: number, velocityX: number): boolean | null {
  const daleko = Math.abs(offsetX) > PRAH_VZDALENOST
  const svihnuti =
    Math.abs(offsetX) > MIN_SVIHNUTI &&
    Math.abs(velocityX) > PRAH_RYCHLOST &&
    Math.sign(velocityX) === Math.sign(offsetX)

  if (!daleko && !svihnuti) return null
  return offsetX > 0
}
