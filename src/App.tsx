import { AnimatePresence, MotionConfig } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { DecisionButtons } from './components/DecisionButtons'
import { Header } from './components/Header'
import { HorseCard } from './components/HorseCard'
import { MatchDialog } from './components/MatchDialog'
import { MatchesScreen } from './components/MatchesScreen'
import { OutOfHorses } from './components/OutOfHorses'
import { SwipeCard, type Direction } from './components/SwipeCard'
import { horses, type Horse } from './data/kone'
import { useView } from './lib/route'
import {
  decide,
  isMatch,
  loadState,
  matchedHorses,
  remainingHorses,
  restart,
  saveState,
} from './lib/stado'

/** localStorage, nebo `undefined`, když ho prohlížeč nepustí (např. zakázané cookies). */
function getStorage(): Storage | undefined {
  try {
    return window.localStorage
  } catch {
    return undefined
  }
}

export default function App() {
  const [state, setState] = useState(() => loadState(getStorage(), horses))
  const [direction, setDirection] = useState<Direction>(1)
  const [match, setMatch] = useState<Horse | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const { view, setView, navigated } = useView()
  const shodyTlacitko = useRef<HTMLButtonElement>(null)

  const remaining = remainingHorses(horses, state)
  const [current, next] = remaining
  const matches = matchedHorses(horses, state)
  const matchCount = matches.length

  useEffect(() => saveState(getStorage(), state), [state])

  useEffect(() => {
    document.title = view === 'shody' ? 'Tvoje shody · Koníček 🐴' : 'Koníček 🐴'
    // Po návratu ze seznamu shod vrátíme fokus na tlačítko, kterým se tam šlo.
    if (navigated && view === 'swipe') shodyTlacitko.current?.focus()
  }, [view, navigated])

  // Při odchodu na seznam shod (třeba tlačítkem Zpět v prohlížeči) okno shody zavřeme natrvalo.
  if (view !== 'swipe' && match) setMatch(null)

  function handleDecide(liked: boolean) {
    if (!current) return
    setDirection(liked ? 1 : -1)
    setState((s) => decide(s, current, liked))

    if (isMatch(current, liked)) {
      setMatch(current)
    }
    setAnnouncement(
      `${current.name}: ${liked ? 'ano' : 'ne'}. ` +
        (next ? `Další na řadě: ${next.name}.` : 'Došli koně.'),
    )
  }

  // Šipky na klávesnici: ← ne, → ano. Jen na seznamce a ne, když je otevřené okno shody.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      // e.repeat: podržená šipka by jinak proletěla celou stáj za vteřinu.
      if (view !== 'swipe' || match || e.repeat) return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        handleDecide(e.key === 'ArrowRight')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    // reducedMotion="user": když má uživatelka zapnuté „omezit animace“, karty jen přeskočí.
    <MotionConfig reducedMotion="user">
      {/* Jen minimální výška: obsah zaplní obrazovku, a když se nevejde (mobil na šířku,
          zvětšené písmo), stránka se radši posune, než aby karta ořízla text. */}
      <div className="nizky:gap-3 nizky:pb-4 mx-auto flex min-h-[min(100dvh,900px)] w-full max-w-md flex-col gap-4 overflow-x-clip px-4 pt-4 pb-6">
        {view === 'shody' ? (
          <MatchesScreen
            matches={matches}
            onBack={() => setView('swipe')}
            focusHeading={navigated}
          />
        ) : (
          <>
            <Header
              matchCount={matchCount}
              onOpenMatches={() => setView('shody')}
              matchesButtonRef={shodyTlacitko}
            />

            <main className="nizky:gap-4 flex flex-1 flex-col gap-6">
              {/* Mřížka s jednou buňkou: karty leží přes sebe, ale výška se řídí obsahem karty. */}
              <div className="grid flex-1 grid-cols-[minmax(0,1fr)]">
                {current ? (
                  <>
                    {/* Kůň na řadě po tomhle čouhá zpoza karty, ať je vidět, že jich je víc. */}
                    {next && (
                      <div
                        aria-hidden="true"
                        inert
                        className="col-start-1 row-start-1 translate-y-2 scale-95"
                      >
                        <HorseCard horse={next} />
                      </div>
                    )}
                    <AnimatePresence initial={false} custom={direction}>
                      <SwipeCard key={current.id} horse={current} onDecide={handleDecide} />
                    </AnimatePresence>
                  </>
                ) : (
                  <OutOfHorses
                    matchCount={matchCount}
                    onRestart={() => setState(restart)}
                    onShowMatches={() => setView('shody')}
                  />
                )}
              </div>

              {current && (
                <>
                  <DecisionButtons
                    horseName={current.name}
                    onNope={() => handleDecide(false)}
                    onLike={() => handleDecide(true)}
                  />
                  <p className="text-kopyto-700 -mt-3 hidden text-center text-sm sm:block">
                    Tip: táhni kartu do strany, nebo použij šipky ← →
                  </p>
                </>
              )}
            </main>
          </>
        )}

        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>

      {view === 'swipe' && match && <MatchDialog horse={match} onClose={() => setMatch(null)} />}
    </MotionConfig>
  )
}
