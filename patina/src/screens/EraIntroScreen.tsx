import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'

export default function EraIntroScreen() {
  const navigate   = useNavigate()
  const currentEra = useGameStore(s => s.currentEra)

  const eraLabel = currentEra === 'goldRush'
    ? '⛏️ California Gold Rush (1849)'
    : '📉 The Great Depression (1929)'

  const backstory = currentEra === 'goldRush'
    ? 'The year is 1849. Gold has been discovered in California and thousands are rushing west. Will you strike it rich — or go broke trying?'
    : 'The year is 1929. The stock market has crashed and banks are failing. Every dollar counts. Survival is the first lesson.'

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-center px-6 gap-6 screen-enter">
      <div className="text-6xl">{currentEra === 'goldRush' ? '⛏️' : '🏚️'}</div>
      <h2 className="text-2xl font-bold text-warm">{eraLabel}</h2>
      <p className="text-warm-muted text-sm max-w-[280px] leading-relaxed">{backstory}</p>
      <button
        onClick={() => navigate('/task')}
        className="bg-gold text-void font-bold px-8 py-3 rounded-xl hover:bg-gold-dark active:scale-95 transition-all"
      >
        Start Era
      </button>
    </div>
  )
}