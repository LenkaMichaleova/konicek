interface Props {
  matchCount: number
}

export function Header({ matchCount }: Props) {
  return (
    <header className="flex items-center justify-between gap-4">
      <h1 className="text-3xl font-bold">
        <span aria-hidden="true">🐴</span> Koníček
      </h1>

      {/* Ve 4. kroku z toho bude tlačítko na seznam shod. */}
      <p className="border-kopyto-900 rounded-full border-2 bg-white px-4 py-1 font-semibold">
        <span aria-hidden="true">💘</span> Shody ({matchCount})
      </p>
    </header>
  )
}
