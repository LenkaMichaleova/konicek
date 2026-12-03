import { motion, useMotionValue, useTransform, type PanInfo, type Variants } from 'motion/react'
import type { Horse } from '../data/kone'
import { PRAH_VZDALENOST, swipeDecision } from '../lib/swipe'
import { HorseCard } from './HorseCard'

/** Směr, kterým karta odlétá: -1 = doleva (ne), 1 = doprava (ano). */
export type Direction = -1 | 1

interface Props {
  horse: Horse
  onDecide: (liked: boolean) => void
}

const variants: Variants = {
  enter: { scale: 0.95, y: 10 },
  center: { scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 26 } },
  exit: (dir: Direction) => ({
    x: dir * 520,
    rotate: dir * 22,
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' },
  }),
}

export function SwipeCard({ horse, onDecide }: Props) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-250, 250], [-14, 14])
  const anoOpacity = useTransform(x, [20, PRAH_VZDALENOST], [0, 1])
  const neOpacity = useTransform(x, [-PRAH_VZDALENOST, -20], [1, 0])

  function handleDragEnd(_: unknown, info: PanInfo) {
    const liked = swipeDecision(info.offset.x, info.velocity.x)
    // Při `null` se karta díky dragSnapToOrigin vrátí na místo.
    if (liked !== null) onDecide(liked)
  }

  return (
    <motion.div
      className="cursor-kopyto-klik relative col-start-1 row-start-1 touch-pan-y select-none [-webkit-touch-callout:none]"
      style={{ x, rotate }}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      drag="x"
      dragSnapToOrigin
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
    >
      <HorseCard horse={horse} />

      {/* Razítka během tahání. Pro čtečky jsou zbytečná, ty mají tlačítka. */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: anoOpacity }}
        className="border-mrkev-700 text-mrkev-700 pointer-events-none absolute top-8 left-6 -rotate-12 rounded-xl border-4 bg-white/85 px-3 py-1 text-3xl font-bold"
      >
        ANO ♥
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: neOpacity }}
        className="border-kopyto-900 text-kopyto-900 pointer-events-none absolute top-8 right-6 rotate-12 rounded-xl border-4 bg-white/85 px-3 py-1 text-3xl font-bold"
      >
        NE ✕
      </motion.span>
    </motion.div>
  )
}
