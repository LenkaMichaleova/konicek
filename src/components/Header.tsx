import type { Ref } from 'react'

interface Props {
  matchCount: number
  onOpenMatches: () => void
  /** Sem se vrací fokus, když se uživatelka vrátí ze seznamu shod. */
  matchesButtonRef?: Ref<HTMLButtonElement>
}

export function Header({ matchCount, onOpenMatches, matchesButtonRef }: Props) {
  return (
    <header className="flex items-center justify-between gap-4">
      <h1 className="text-3xl font-bold">
        <span aria-hidden="true">🐴</span> Koníček
      </h1>

      <button
        ref={matchesButtonRef}
        type="button"
        onClick={onOpenMatches}
        aria-label={`Shody: ${matchCount}. Otevřít seznam shod`}
        className="border-kopyto-900 shadow-tlacitko hover:bg-seno-200 active:shadow-tlacitko-stisk focus-visible:outline-mrkev-500 rounded-full border-2 bg-white px-4 py-1 font-semibold transition focus-visible:outline-4 focus-visible:outline-offset-4 active:translate-x-0.5 active:translate-y-0.5 motion-reduce:transition-none"
      >
        <span aria-hidden="true">💘</span> Shody ({matchCount})
      </button>
    </header>
  )
}
