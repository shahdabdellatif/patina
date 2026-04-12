// ═══════════════════════════════════════════════════════
//   SCREEN — SplashScreen
//   Shows on app launch, auto-advances after 3.8s
// ═══════════════════════════════════════════════════════

import { useState, useEffect } from "react"
import { cream, pink, pinkLight, yellow, medium, muted } from "../tokens"
import Logo from "../components/Logo"

interface Props {
  onDone: () => void
}

const SplashScreen = ({ onDone }: Props) => {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const exit = setTimeout(() => setExiting(true), 3200)
    const done = setTimeout(() => onDone(), 3800)
    return () => { clearTimeout(exit); clearTimeout(done) }
  }, [onDone])

  const handleSkip = () => { setExiting(true); setTimeout(onDone, 500) }

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 999,
      background: cream,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      animation: exiting
        ? "splash-out 0.6s ease-in forwards"
        : "splash-in 0.5s ease-out forwards",
      overflow: "hidden",
    }}>
      {/* Background blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -120, right: -120, width: 420, height: 420,
          background: pinkLight, borderRadius: "50%", filter: "blur(80px)", opacity: 0.65 }} />
        <div style={{ position: "absolute", bottom: -100, left: -100, width: 380, height: 380,
          background: yellow, borderRadius: "50%", filter: "blur(75px)", opacity: 0.55 }} />
        <div style={{ position: "absolute", top: "50%", left: "50%",
          width: 340, height: 340, borderRadius: "50%",
          border: `2px solid ${pink}28`,
          animation: "pulse-ring 2.2s ease-in-out infinite" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%",
          width: 460, height: 460, borderRadius: "50%",
          border: `1px solid ${yellow}45`,
          animation: "pulse-ring 2.2s ease-in-out infinite 0.5s" }} />
      </div>

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 2,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Logo size={220} />
        <p style={{
          fontSize: 11, letterSpacing: 4.5, color: medium,
          textTransform: "uppercase", fontWeight: 600, marginTop: 8,
          animation: "splash-in 0.8s ease-out 0.5s both",
        }}>
          A Financial Time‑Travel Adventure
        </p>
        <div style={{ marginTop: 32, width: 160, height: 3,
          background: `${pink}20`, borderRadius: 3, overflow: "hidden" }}>
          <div style={{
            height: "100%", borderRadius: 3,
            background: `linear-gradient(90deg, ${yellow}, ${pink})`,
            animation: "progress-fill 3.2s linear forwards",
          }} />
        </div>
      </div>

      {/* Skip button */}
      <button onClick={handleSkip} style={{
        position: "absolute", bottom: 40,
        background: "transparent",
        border: `1px solid ${pink}35`,
        color: muted, fontSize: 11, letterSpacing: 2,
        padding: "7px 18px", borderRadius: 20, cursor: "pointer",
        textTransform: "uppercase", fontWeight: 500,
        animation: "skip-fade 0.6s ease-out 1.5s both",
        transition: "all 0.2s",
      }}>
        Skip →
      </button>
    </div>
  )
}

export default SplashScreen