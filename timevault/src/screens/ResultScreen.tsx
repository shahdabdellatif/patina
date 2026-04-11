import { useLocation, useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import type { ResultRouterState } from '../types'

export default function ResultScreen() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const nextTask  = useGameStore(s => s.nextTask)
  const taskIndex = useGameStore(s => s.currentTaskIndex)
  const gameOver  = useGameStore(s => s.gameOver)

  const state = location.state as ResultRouterState | null

  const handleContinue = () => {
    nextTask()
    if (gameOver) {
      navigate('/game-over', { replace: true })
    } else if (taskIndex + 1 >= 5) {
      navigate('/report')
    } else {
      navigate('/task')
    }
  }

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-center px-6 gap-5 screen-enter">
      <div className="text-5xl">{state?.choice.isCorrect ? '✅' : '❌'}</div>
      <h2 className="text-2xl font-bold text-warm">
        {state?.choice.isCorrect ? 'Smart Move!' : 'Ouch!'}
      </h2>
      <p className="text-warm-muted text-sm max-w-[280px]">{state?.choice.consequence}</p>
      {state && (
        <p className={`font-bold text-lg ${state.choice.moneyDelta >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {state.choice.moneyDelta >= 0 ? '+' : ''}{state.choice.moneyDelta} gold
        </p>
      )}
      <button
        onClick={handleContinue}
        className="bg-gold text-void font-bold px-8 py-3 rounded-xl mt-2 hover:bg-gold-dark active:scale-95 transition-all"
      >
        Continue →
      </button>
    </div>
  )
}