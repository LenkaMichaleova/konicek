import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { primaryButton } from './styles'
import { photoUrl, type Horse } from '../data/kone'

interface Props {
  horse: Horse
  onClose: () => void
}

const kolecko =
  'grid size-28 place-items-center overflow-hidden rounded-full border-[3px] border-kopyto-900 shadow-tlacitko'

/**
 * Okno „Je to shoda!“. Nativní <dialog> zařídí fokus uvnitř okna,
 * zavření klávesou Esc i oznámení čtečkám.
 */
export function MatchDialog({ horse, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const zavrit = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="shoda-nadpis"
      aria-describedby="shoda-popis"
      className="rounded-karta border-kopyto-900 bg-seno-50 text-kopyto-900 shadow-karta backdrop:bg-kopyto-900/60 m-auto w-[calc(100%-2rem)] max-w-sm border-[3px] p-0"
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0, rotate: -4 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 18 }}
        className="flex flex-col items-center gap-5 px-6 pt-7 pb-6 text-center"
      >
        <h2 id="shoda-nadpis" className="text-4xl font-bold">
          Je to shoda! <span aria-hidden="true">💘</span>
        </h2>

        <div className="flex items-center" aria-hidden="true">
          <div className={`${kolecko} bg-mrkev-400 text-3xl font-bold text-white`}>TY</div>
          <div className={`${kolecko} bg-seno-200 -ml-4 rotate-3`}>
            <img
              src={photoUrl(horse.photo)}
              alt=""
              className="size-full object-cover object-[50%_55%]"
            />
          </div>
        </div>

        <p id="shoda-popis" className="text-kopyto-800 text-lg">
          Ty a {horse.name} se máte rádi. Tohle je láska na první íhahá!
        </p>

        <div className="flex w-full flex-col items-center gap-3">
          {/* Chat zatím není: tlačítko jen zavře okno, kůň už je ve shodách. */}
          <button type="button" onClick={zavrit} className={`${primaryButton} w-full`}>
            Napsat zprávu
          </button>
          <button
            type="button"
            onClick={zavrit}
            className="hover:text-mrkev-600 focus-visible:outline-mrkev-500 rounded px-2 py-1 font-semibold underline underline-offset-4 focus-visible:outline-4"
          >
            Hledat dál
          </button>
        </div>
      </motion.div>
    </dialog>
  )
}
