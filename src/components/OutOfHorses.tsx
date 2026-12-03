import { linkButton, primaryButton } from './styles'

interface Props {
  matchCount: number
  onRestart: () => void
  onShowMatches: () => void
}

export function OutOfHorses({ matchCount, onRestart, onShowMatches }: Props) {
  return (
    <section
      aria-labelledby="dosli-nadpis"
      className="rounded-karta border-kopyto-900/50 bg-seno-50 flex h-full flex-col items-center justify-center gap-4 border-[3px] border-dashed p-8 text-center"
    >
      <p className="text-6xl" aria-hidden="true">
        🐴💨
      </p>
      <h2 id="dosli-nadpis" className="text-3xl font-bold">
        Došli koně!
      </h2>
      <p className="text-kopyto-800 text-lg">
        Celá stáj je proklikaná. Všichni se šli napást a nový kůň zatím nepřiklusal.
      </p>
      <p className="text-kopyto-700">
        {matchCount > 0
          ? 'Shody ti zůstanou, i když začneš znovu.'
          : 'Zkus to znovu, třeba si to někdo rozmyslel. (Nerozmyslel, ale zkusit to můžeš.)'}
      </p>
      {/* Tlačítka ✕/♥ zmizela, tak fokus přesuneme sem, ať se klávesnice neztratí. */}
      <button type="button" autoFocus onClick={onRestart} className={`${primaryButton} mt-2`}>
        Osedlat a jet znovu
      </button>
      {matchCount > 0 && (
        <button type="button" onClick={onShowMatches} className={linkButton}>
          Prohlédnout shody
        </button>
      )}
    </section>
  )
}
