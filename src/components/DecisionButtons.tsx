interface Props {
  horseName: string
  onNope: () => void
  onLike: () => void
}

const zaklad =
  'grid size-18 nizky:size-16 place-items-center rounded-full border-[3px] border-kopyto-900 ' +
  'shadow-tlacitko transition active:translate-x-0.5 active:translate-y-0.5 ' +
  'active:shadow-tlacitko-stisk motion-reduce:transition-none'

export function DecisionButtons({ horseName, onNope, onLike }: Props) {
  return (
    <div className="flex items-center justify-center gap-10">
      <button
        type="button"
        onClick={onNope}
        aria-label={`Ne, ${horseName} mě nezajímá`}
        className={`${zaklad} text-kopyto-900 hover:bg-seno-200 bg-white`}
      >
        <svg viewBox="0 0 24 24" className="size-8" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <button
        type="button"
        onClick={onLike}
        aria-label={`Ano, ${horseName} se mi líbí`}
        className={`${zaklad} bg-mrkev-500 hover:bg-mrkev-400 text-white`}
      >
        {/* Bílé srdce s hnědým obrysem: samotná bílá na oranžové by byla málo vidět. */}
        <svg viewBox="0 0 24 24" className="size-9" aria-hidden="true">
          <path
            d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"
            fill="currentColor"
            stroke="var(--color-kopyto-900)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  )
}
