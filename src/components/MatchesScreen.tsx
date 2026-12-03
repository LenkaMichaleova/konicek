import { useEffect, useRef } from 'react'
import { photoUrl, type Horse } from '../data/kone'
import { plural } from '../lib/format'
import { primaryButton } from './styles'

interface Props {
  matches: Horse[]
  onBack: () => void
  /** Po přepnutí obrazovky přesunout fokus na nadpis (ne při prvním načtení stránky). */
  focusHeading: boolean
}

const SLOUPCE = 3

export function MatchesScreen({ matches, onBack, focusHeading }: Props) {
  const nadpis = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (focusHeading) nadpis.current?.focus()
  }, [focusHeading])

  // Prázdná čárkovaná kolečka doplní poslední řádek, jako na skice: místo pro další lásky.
  const volnaMista = matches.length > 0 ? (SLOUPCE - (matches.length % SLOUPCE)) % SLOUPCE : 0

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="hover:text-mrkev-600 focus-visible:outline-mrkev-500 -ml-2 rounded-full px-2 py-1 text-lg font-semibold focus-visible:outline-4"
        >
          <span aria-hidden="true">←</span> Zpět ke koním
        </button>
      </div>

      <h1
        ref={nadpis}
        tabIndex={-1}
        className="text-4xl leading-tight font-bold focus-visible:outline-none"
      >
        Tvoje shody
      </h1>

      <main className="-mx-4 min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        {matches.length === 0 ? (
          <section className="rounded-karta border-kopyto-900/50 bg-seno-50 flex flex-col items-center gap-4 border-[3px] border-dashed p-8 text-center">
            <p className="text-xl">
              Zatím žádná shoda…{' '}
              <span className="whitespace-nowrap">
                Swipuj dál! <span aria-hidden="true">🐴💔</span>
              </span>
            </p>
            <p className="text-kopyto-700">
              Láska je jako dostihy: kdo vydrží do cíle, ten vyhraje.
            </p>
            <button type="button" onClick={onBack} className={primaryButton}>
              Jdu hledat koníčka
            </button>
          </section>
        ) : (
          <>
            <p className="text-kopyto-700 mb-5 text-lg">
              Máš {plural(matches.length, 'shodu', 'shody', 'shod')}. Tolik lásky, že by to uvezl
              jen tažný kůň.
            </p>
            <ul className="grid grid-cols-3 gap-x-3 gap-y-5">
              {matches.map((horse) => (
                <li key={horse.id} className="flex flex-col items-center gap-2 text-center">
                  <div className="border-kopyto-900 bg-seno-200 shadow-tlacitko aspect-square w-full max-w-28 overflow-hidden rounded-full border-[3px]">
                    <img
                      src={photoUrl(horse.photo)}
                      alt=""
                      className="size-full object-cover object-[50%_55%]"
                    />
                  </div>
                  <span className="text-lg leading-tight font-semibold">{horse.name}</span>
                </li>
              ))}
              {Array.from({ length: volnaMista }, (_, i) => (
                <li key={`volno-${i}`} aria-hidden="true" className="flex flex-col items-center">
                  <div className="border-kopyto-900/40 aspect-square w-full max-w-28 rounded-full border-[3px] border-dashed" />
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  )
}
