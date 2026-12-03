import { AnimatePresence, MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { DecisionButtons } from './components/DecisionButtons'
import { Header } from './components/Header'
import { HorseCard } from './components/HorseCard'
import { MatchDialog } from './components/MatchDialog'
import { OutOfHorses } from './components/OutOfHorses'
import { SwipeCard, type Direction } from './components/SwipeCard'
import { horses, type Horse } from './data/kone'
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

  const remaining = remainingHorses(horses, state)
  const [current, next] = remaining
  const matchCount = matchedHorses(horses, state).length

  useEffect(() => saveState(getStorage(), state), [state])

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

  // Šipky na klávesnici: ← ne, → ano. Když je otevřené okno shody, nic nedělají.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (match || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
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
      <div className="mx-auto flex h-dvh max-h-[900px] w-full max-w-md flex-col gap-4 overflow-x-clip px-4 pt-4 pb-6">
        <Header matchCount={matchCount} />

        <main className="flex min-h-0 flex-1 flex-col gap-6">
          <div className="relative min-h-0 flex-1">
            {current ? (
              <>
                {/* Kůň na řadě po tomhle čouhá zpoza karty, ať je vidět, že jich je víc. */}
                {next && (
                  <div aria-hidden="true" inert className="absolute inset-0 translate-y-2 scale-95">
                    <HorseCard horse={next} />
                  </div>
                )}
                <AnimatePresence initial={false} custom={direction}>
                  <SwipeCard key={current.id} horse={current} onDecide={handleDecide} />
                </AnimatePresence>
              </>
            ) : (
              <OutOfHorses matchCount={matchCount} onRestart={() => setState(restart)} />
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

        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>

      {match && <MatchDialog horse={match} onClose={() => setMatch(null)} />}
    </MotionConfig>
  )
}
