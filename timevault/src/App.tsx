import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useGameStore } from './store/gameStore'

import LandingScreen     from './screens/LandingScreen'
import EraIntroScreen    from './screens/EraIntroScreen'
import TaskScreen        from './screens/TaskScreen'
import ResultScreen      from './screens/ResultScreen'
import ReportCardScreen  from './screens/ReportCardScreen'
import GameOverScreen    from './screens/GameOverScreen'

// ── TEST IMPORT (remove after testing) ──
import { askMentor, generateReportSummary } from './services/gemini'
// ────────────────────────────────────────

function GameOverGuard({ children }: { children: React.ReactNode }) {
  const gameOver = useGameStore(s => s.gameOver)
  const navigate = useNavigate()
  useEffect(() => {
    if (gameOver) navigate('/game-over', { replace: true })
  }, [gameOver, navigate])
  return <>{children}</>
}

export default function App() {

  // ── TEST (remove after testing) ──
  useEffect(() => {
    console.log("TEST RUNNING")
    const test = async () => {
      const mentorReply = await askMentor(
        "Should I buy a pickaxe or pan?",
        "goldRush",
        "Choose Your Route"
      )
      console.log("MENTOR:", mentorReply)

      const report = await generateReportSummary(
        [
          { taskId: "gr-1", taskTitle: "Choose Your Route", correct: true,  moneyDelta: -5  },
          { taskId: "gr-2", taskTitle: "Supply Store",      correct: false, moneyDelta: -40 },
        ],
        "goldRush",
        72
      )
      console.log("REPORT:", report)
    }
    test()
  }, [])
  // ─────────────────────────────────

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-void flex justify-center overflow-x-hidden">
        <div className="w-full max-w-[430px] relative shadow-2xl min-h-screen border-x border-void-mid">
          <Routes>
            <Route path="/"          element={<LandingScreen />} />
            <Route path="/game-over" element={<GameOverScreen />} />
            <Route path="/era-intro" element={<GameOverGuard><EraIntroScreen /></GameOverGuard>} />
            <Route path="/task"      element={<GameOverGuard><TaskScreen /></GameOverGuard>} />
            <Route path="/result"    element={<GameOverGuard><ResultScreen /></GameOverGuard>} />
            <Route path="/report"    element={<GameOverGuard><ReportCardScreen /></GameOverGuard>} />
            <Route path="*"          element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}