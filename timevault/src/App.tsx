

import { useState } from "react"
import { cream, pink, pinkLight, yellow } from "./tokens"

import SplashScreen      from "./screens/SplashScreen"
import LandingScreen     from "./screens/LandingScreen"
import EraIntroScreen    from "./screens/EraIntroScreen"
import TaskScreen        from "./screens/TaskScreen"
import MentorScreen      from "./screens/MentorScreen"
import ResultScreen      from "./screens/ResultScreen"
import ReportCardScreen  from "./screens/ReportCardScreen"

// ── Phone frame wrapper ──────────────────────────────────
const PhoneFrame = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: "relative" }}>
    <div style={{
      width: 375, height: 780, background: cream,
      borderRadius: 48, border: `2.5px solid ${pinkLight}`,
      boxShadow: `0 0 0 1px ${pink}18, 0 30px 80px ${pink}28, 0 0 60px ${yellow}40`,
      position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      {/* Notch */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 120, height: 28, background: "#2d1f3d",
        borderRadius: "0 0 18px 18px", zIndex: 50,
      }} />
      {/* Side button */}
      <div style={{
        position: "absolute", right: -4, top: 120,
        width: 4, height: 60, background: pinkLight,
        borderRadius: "0 4px 4px 0",
      }} />
      {children}
    </div>
  </div>
)

// ── Screen IDs ───────────────────────────────────────────
type Screen = "landing" | "era" | "task" | "mentor" | "result" | "report"

const SCREENS: Screen[] = ["landing", "era", "task", "mentor", "result", "report"]
const LABELS            = ["Start", "Era Intro", "Task", "Mentor", "Result", "Report"]

// ── Main App ─────────────────────────────────────────────
export default function App() {
  const [screen,     setScreen]     = useState<Screen | "splash">("splash")
  const [splashDone, setSplashDone] = useState(false)
  const isLanding = screen === "landing"

  const handleSplashDone = () => {
    setSplashDone(true)
    setScreen("landing")
  }

  const renderScreen = () => {
    switch (screen) {
      case "landing": return <LandingScreen    onStart={() => setScreen("era")}     />
      case "era":     return <EraIntroScreen   onStart={() => setScreen("task")}    />
      case "task":    return <TaskScreen        onMentor={() => setScreen("mentor")} onResult={() => setScreen("result")} />
      case "mentor":  return <MentorScreen      onBack={() => setScreen("task")}    />
      case "result":  return <ResultScreen      onNext={() => setScreen("report")}  />
      case "report":  return <ReportCardScreen  onNext={() => setScreen("era")}     onReplay={() => setScreen("landing")} />
      default:        return null
    }
  }

  return (
    <>
      {/* Splash always shows first */}
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}

      <div style={{
        background: isLanding
          ? cream
          : `linear-gradient(140deg, ${cream} 0%, ${pinkLight} 60%, ${yellow}60 100%)`,
        minHeight: "100vh",
        display: splashDone ? "flex" : "none",
        flexDirection: "column",
        alignItems: isLanding ? "stretch" : "center",
        justifyContent: isLanding ? "flex-start" : "center",
        padding: isLanding ? 0 : "40px 20px 60px",
        gap: isLanding ? 0 : 24,
      }}>

        {/* Dev nav tabs — remove before shipping */}
        {!isLanding && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
            {SCREENS.map((id, i) => (
              <button key={id} onClick={() => setScreen(id)} style={{
                background: screen === id ? `${pink}18` : "transparent",
                border: `1px solid ${screen === id ? pink : `${pink}30`}`,
                color: screen === id ? pink : "#7a5c8a",
                padding: "6px 14px", borderRadius: 20,
                fontSize: 11, cursor: "pointer", letterSpacing: 1,
                fontWeight: screen === id ? 700 : 400, transition: "all 0.2s",
              }}>
                {LABELS[i]}
              </button>
            ))}
          </div>
        )}

        {isLanding
          ? renderScreen()
          : <PhoneFrame>{renderScreen()}</PhoneFrame>
        }
      </div>
    </>
  )
}