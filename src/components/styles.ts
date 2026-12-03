// Rámeček fokusu řeší globálně `:focus-visible` v index.css, tady ho neopakujeme.

/**
 * Hlavní oranžové tlačítko s „nakresleným“ stínem, které se po stisku zamáčkne.
 * Text je hnědý, ne bílý: bílá na oranžové má kontrast jen 2,9 : 1.
 */
export const primaryButton =
  'rounded-full border-[3px] border-kopyto-900 bg-mrkev-500 px-6 py-3 text-lg font-bold text-kopyto-900 ' +
  'shadow-tlacitko transition hover:bg-mrkev-400 active:translate-x-0.5 active:translate-y-0.5 ' +
  'active:shadow-tlacitko-stisk motion-reduce:transition-none'

/** Méně výrazná akce, která vypadá jako podtržený odkaz („Hledat dál“, „Prohlédnout shody“). */
export const linkButton =
  'rounded px-2 py-1 font-semibold underline underline-offset-4 hover:text-mrkev-700'
