import { useState } from 'react'
import { DecisionButtons } from './components/DecisionButtons'
import { Header } from './components/Header'
import { HorseCard } from './components/HorseCard'
import { horses } from './data/kone'

export default function App() {
  // Zatím jen listujeme koně dokola. Swipe, shody a paměť přijdou ve 3. kroku.
  const [index, setIndex] = useState(0)
  const horse = horses[index]
  const dalsi = () => setIndex((i) => (i + 1) % horses.length)

  return (
    <div className="mx-auto flex h-dvh max-h-[900px] w-full max-w-md flex-col gap-4 px-4 pt-4 pb-6">
      <Header matchCount={0} />

      <main className="flex min-h-0 flex-1 flex-col gap-6">
        <div className="min-h-0 flex-1">
          <HorseCard key={horse.id} horse={horse} />
        </div>
        <DecisionButtons horseName={horse.name} onNope={dalsi} onLike={dalsi} />
      </main>
    </div>
  )
}
