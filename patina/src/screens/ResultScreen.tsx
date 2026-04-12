import { ArrowRight, CheckCircle, XCircle, TrendingUp, TrendingDown, Lightbulb } from "lucide-react"
import { cream, pink, pinkDark, yellow, dark, medium, white, goodGreen } from "../tokens"
import type { Task } from "../types"

interface Outcome {
  probability: number
  moneyDelta: number
  consequence: string
}

interface Choice {
  label: string
  isCorrect: boolean
  outcomes: Outcome[]
}

interface Props {
  onNext: () => void
  task: Task
  selectedChoice: Choice
  selectedOutcome: Outcome
  totalMoney: number
}

const ResultScreen = ({ onNext, task, selectedChoice, selectedOutcome, totalMoney }: Props) => {
  const isCorrect = selectedChoice.isCorrect
  const isGain = selectedOutcome.moneyDelta >= 0

  return (
    <div style={{
      display: "flex", flexDirection: "column", height: "100%", background: cream,
      alignItems: "center", justifyContent: "center",
      padding: "44px 26px 30px", textAlign: "center", overflowY: "auto",
    }}>
      {/* Result icon */}
      <div style={{
        width: 112, height: 112, borderRadius: "50%",
        background: `${isCorrect ? goodGreen : pinkDark}14`,
        border: `2px solid ${isCorrect ? goodGreen : pinkDark}50`,
        boxShadow: `0 0 32px ${isCorrect ? goodGreen : pinkDark}28`,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 22, animation: "pop 0.5s cubic-bezier(.175,.885,.32,1.275)",
      }}>
        {isCorrect ? (
          <CheckCircle size={54} color={goodGreen} strokeWidth={1.8} />
        ) : (
          <XCircle size={54} color={pinkDark} strokeWidth={1.8} />
        )}
      </div>

      <h2 style={{
        fontSize: 23, fontWeight: 900,
        color: isCorrect ? goodGreen : pinkDark,
        letterSpacing: 1, marginBottom: 12
      }}>
        {isCorrect ? "Smart Choice!" : "Tough Break!"}
      </h2>

      <p style={{ fontSize: 13.5, color: medium, lineHeight: 1.75, marginBottom: 22, maxWidth: 300 }}>
        {selectedOutcome.consequence}
      </p>

      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        fontSize: 22, fontWeight: 800,
        color: isGain ? goodGreen : pinkDark,
        marginBottom: 24
      }}>
        {isGain ? <TrendingUp size={22} /> : <TrendingDown size={22} />}
        {selectedOutcome.moneyDelta >= 0 ? "+" : ""}{selectedOutcome.moneyDelta} → ${totalMoney} total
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
          <strong style={{ color: pinkDark }}>{task.concept}:</strong> {task.lesson}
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
}

export default ResultScreen
