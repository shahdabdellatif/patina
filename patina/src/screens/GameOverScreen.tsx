import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'

export default function GameOverScreen() {
  const money     = useGameStore(s => s.money)
  const decisions = useGameStore(s => s.decisions)
  const resetGame = useGameStore(s => s.resetGame)
  const navigate  = useNavigate()

  const correctCount = decisions.filter(d => d.correct).length

  const handleRestart = () => {
    resetGame()
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-center px-6 py-12 gap-5">
      <div className="text-7xl mb-2">💀</div>
      <h1 className="text-3xl font-bold text-white">Out of Lives</h1>
      <p className="text-warm-muted text-sm max-w-[260px] leading-relaxed">
        The timeline has closed on your journey.
      </p>

      <div className="w-full max-w-[280px] bg-void-mid border border-white/10 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-warm/60 text-sm">💰 Final Balance</span>
          <span className="font-bold text-sm text-gold">${money}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-warm/60 text-sm">✅ Correct Choices</span>
          <span className="font-bold text-sm text-white">{correctCount} / {decisions.length}</span>
        </div>
      </div>

      <p className="text-warm/40 text-xs italic max-w-[240px]">
        "Every financial legend made mistakes before they made history."
      </p>

      <button
        onClick={handleRestart}
        className="bg-gold hover:bg-gold-dark active:scale-95 text-void font-bold text-base px-10 py-3.5 rounded-xl transition-all"
      >
        Try Again
      </button>
    </div>
<<<<<<< HEAD:timevault/src/screens/GameOverScreen.tsx
  )
}
=======
  )}
>>>>>>> origin/main:patina/src/screens/GameOverScreen.tsx
