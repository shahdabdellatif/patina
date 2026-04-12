import { useNavigate } from 'react-router-dom'

export default function LandingScreen() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-center px-6 gap-6">
      <div className="text-5xl">⏰</div>
      <h1 className="text-4xl font-extrabold text-gold text-glow-gold">TIME VAULT</h1>
      <p className="text-warm-muted text-sm">A Financial Time-Travel Adventure</p>
      <button
        onClick={() => navigate('/era-intro')}
        className="bg-gold text-void font-bold px-8 py-3 rounded-xl mt-4 hover:bg-gold-dark active:scale-95 transition-all"
      >
        Begin Journey
      </button>
    </div>
  )
}