import { useGameStore } from '../store/gameStore'

const TOTAL_LIVES = 3
const TASKS_PER_ERA = 5

export default function GameHeader() {
  const lives            = useGameStore(s => s.lives)
  const money            = useGameStore(s => s.money)
  const currentTaskIndex = useGameStore(s => s.currentTaskIndex)
  const currentEra       = useGameStore(s => s.currentEra)

  const accentClass =
    currentEra === 'goldRush'
      ? 'text-gold border-gold/40 bg-gold/10'
      : 'text-blue-300 border-blue-400/40 bg-blue-400/10'

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-void-mid border-b border-white/10 sticky top-0 z-10">
      <div className="flex gap-1">
        {Array.from({ length: TOTAL_LIVES }, (_, i) => (
          <span key={i} className={`text-lg transition-all duration-300 ${i < lives ? 'opacity-100' : 'opacity-20 grayscale'}`}>
            ❤️
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: TASKS_PER_ERA }, (_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              i < currentTaskIndex
                ? 'w-2 h-2 bg-gold opacity-70'
                : i === currentTaskIndex
                ? 'w-2.5 h-2.5 bg-gold shadow-[0_0_6px_#f5c518]'
                : 'w-2 h-2 bg-white/20'
            }`}
          />
        ))}
      </div>

      <div className={`border font-bold text-sm px-3 py-1 rounded-full ${accentClass}`}>
        ${money}
      </div>
    </header>
  )
}