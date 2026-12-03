import { photoUrl, type Horse } from '../data/kone'
import { formatAge, formatDistance, formatNumber } from '../lib/format'

interface Props {
  horse: Horse
}

export function HorseCard({ horse }: Props) {
  const src = photoUrl(horse.photo)

  return (
    <article
      aria-labelledby={`kun-${horse.id}`}
      className="rounded-karta border-kopyto-900 bg-seno-50 shadow-karta flex h-full flex-col overflow-hidden border-[3px]"
    >
      <div className="bg-seno-200 relative min-h-28 flex-1">
        {src && (
          <img
            src={src}
            alt={`Portrét: ${horse.name}`}
            draggable={false}
            // Výřez drží obličej (oči i pusu), i když je na nízké obrazovce fotka ořezaná.
            className="absolute inset-0 size-full object-cover object-[50%_60%]"
          />
        )}
      </div>

      <div className="border-kopyto-900/40 nizky:gap-1 nizky:pb-4 flex flex-col gap-2 border-t-[3px] border-dashed px-5 pt-3 pb-5 [overflow-wrap:break-word] hyphens-auto">
        <h2 id={`kun-${horse.id}`} className="nizky:text-3xl text-4xl leading-tight font-bold">
          {horse.name},{' '}
          <span aria-hidden="true" className="font-semibold">
            {formatNumber(horse.age)}
          </span>
          <span className="sr-only">{formatAge(horse.age)}</span>
        </h2>

        <p className="text-kopyto-700 nizky:text-base text-lg font-medium">
          {horse.breed} · {formatDistance(horse.distanceKm)}
        </p>

        <p className="text-kopyto-800 leading-snug">{horse.bio}</p>

        <ul aria-label="Zájmy" className="mt-1 flex flex-wrap gap-2">
          {horse.interests.map((zajem) => (
            <li
              key={zajem}
              className="border-kopyto-900 bg-seno-200 rounded-full border-2 px-3 py-0.5 text-sm font-medium"
            >
              {zajem}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
