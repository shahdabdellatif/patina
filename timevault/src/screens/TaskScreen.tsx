import GameHeader from '../components/GameHeader'
import { useGameStore } from '../store/gameStore'

export default function TaskScreen() {
  const currentTaskIndex = useGameStore(s => s.currentTaskIndex)
  const currentEra       = useGameStore(s => s.currentEra)

  return (
    <div className="min-h-screen bg-void flex flex-col screen-enter">
      <GameHeader />
      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center gap-4">
        <p className="text-warm-muted text-sm">
          Era: <span className="text-gold font-semibold">{currentEra}</span> · Task {currentTaskIndex + 1} / 5
        </p>
        <p className="text-warm/40 text-xs">Dev 2 will add the task cards here</p>
      </div>
    </div>
  )
}