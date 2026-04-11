import { useNavigate } from 'react-router-dom'
import { useGameStore, selectScore, selectGrade } from '../store/gameStore'

export default function ReportCardScreen() {
  const navigate  = useNavigate()
  const money     = useGameStore(s => s.money)
  const decisions = useGameStore(s => s.decisions)
  const era       = useGameStore(s => s.currentEra)
  const nextEra   = useGameStore(s => s.nextEra)
  const score     = useGameStore(selectScore)
  const grade     = useGameStore(selectGrade)

  const isLastEra = era === 'greatDepression'

  const handleNext = () => {
    if (isLastEra) {
      navigate('/')
    } else {
      nextEra()
      navigate('/era-intro')
    }
  }

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-center px-6 py-12 gap-5 screen-enter">
      <div className="text-5xl">📋</div>
      <h2 className="text-3xl font-bold text-warm">Era Report Card</h2>
      <p className="text-warm-muted text-sm">
        {era === 'goldRush' ? 'California Gold Rush' : 'The Great Depression'}
      </p>

      <div className="w-24 h-24 rounded-full border-4 border-gold flex items-center justify-center bg-void-mid">
        <span className="text-gold text-2xl font-extrabold">{grade}</span>
      </div>

      <p className="text-warm text-sm">{score}% correct · ${money} balance</p>

      <div className="w-full max-w-[300px] text-left space-y-2">
        {decisions.map(d => (
          <div key={d.taskId} className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${d.correct ? 'bg-green-400' : 'bg-red-400'}`} />
            <span className="text-warm-muted text-xs">{d.taskTitle}</span>
          </div>
        ))}
      </div>

      <button
        onClick={handleNext}
        className="bg-gold text-void font-bold px-10 py-3.5 rounded-xl mt-4 hover:bg-gold-dark active:scale-95 transition-all"
      >
        {isLastEra ? 'Play Again' : 'Next Era →'}
      </button>
    </div>
  )
}