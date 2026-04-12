// ═══════════════════════════════════════════════════════
//   SCREEN — ResultScreen
//   DEV 2 OWNS THIS FILE
//   Wire up: receives choice + rolled outcome via router state
// ═══════════════════════════════════════════════════════

import { ArrowRight, CheckCircle, TrendingUp, Lightbulb } from "lucide-react"
import { cream, pink, pinkDark, yellow, dark, medium, white, goodGreen } from "../tokens"

interface Props {
  onNext: () => void
}

const ResultScreen = ({ onNext }: Props) => (
  <div style={{
    display: "flex", flexDirection: "column", height: "100%", background: cream,
    alignItems: "center", justifyContent: "center",
    padding: "44px 26px 30px", textAlign: "center", overflowY: "auto",
  }}>
    {/* Result icon */}
    <div style={{
      width: 112, height: 112, borderRadius: "50%",
      background: `${goodGreen}14`, border: `2px solid ${goodGreen}50`,
      boxShadow: `0 0 32px ${goodGreen}28`,
      display: "flex", alignItems: "center", justifyContent: "center",
      marginBottom: 22, animation: "pop 0.5s cubic-bezier(.175,.885,.32,1.275)",
    }}>
      <CheckCircle size={54} color={goodGreen} strokeWidth={1.8} />
    </div>

    <h2 style={{ fontSize: 23, fontWeight: 900, color: goodGreen, letterSpacing: 1, marginBottom: 12 }}>
      Smart Choice!
    </h2>
    <p style={{ fontSize: 13.5, color: medium, lineHeight: 1.75, marginBottom: 22, maxWidth: 300 }}>
      You bought the pickaxe for $18. Within a week, you struck a small but steady gold
      vein. Your investment paid off — the tool earned you $60 in your first month of mining.
    </p>

    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      fontSize: 22, fontWeight: 800, color: goodGreen, marginBottom: 24 }}>
      <TrendingUp size={22} /> +$42 → $92 total
    </div>

    {/* Lesson box */}
    <div style={{
      background: white, border: `1.5px solid ${yellow}70`,
      borderRadius: 16, padding: 16, textAlign: "left", marginBottom: 26,
      width: "100%", boxShadow: `0 6px 20px ${yellow}35`,
    }}>
      <div style={{
        fontSize: 10, letterSpacing: 2, color: pinkDark, textTransform: "uppercase",
        marginBottom: 8, display: "flex", alignItems: "center", gap: 6, fontWeight: 800,
      }}>
        <Lightbulb size={13} color={pinkDark} /> Financial Lesson
      </div>
      <div style={{ fontSize: 13, color: medium, lineHeight: 1.7 }}>
        This is <strong style={{ color: pinkDark }}>opportunity cost</strong> — the value of
        what you give up vs. what you gain. Spending $18 on a tool that generates $60 is a
        233% return on investment. Sometimes spending money to make money is the right call.
      </div>
    </div>

    <button onClick={onNext} style={{
      background: `linear-gradient(135deg, ${pink}, ${pinkDark})`,
      color: white, border: "none", padding: 14, width: "100%",
      borderRadius: 16, fontSize: 14, fontWeight: 800, cursor: "pointer",
      letterSpacing: 1, boxShadow: `0 6px 22px ${pink}45`,
      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      transition: "all 0.2s",
    }}>
      Continue to Next Task <ArrowRight size={16} />
    </button>
  </div>
)

export default ResultScreen