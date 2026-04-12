import React from "react"
import { RotateCcw, GraduationCap, Trophy, Zap } from "lucide-react"
import { cream, pink, pinkDark, yellow, dark, medium, muted, white, goodGreen, badRed } from "../tokens"
import { goldRushTasks } from "../data/goldRush"
import { greatDepressionTasks } from "../data/greatDepression"

interface PlayedDecision {
  taskId: string
  good: boolean
  outcomeText: string
  moneyDelta: number
}

interface Props {
  onNext: () => void
  onReplay: () => void
  era: "goldRush" | "greatDepression"
  decisions: PlayedDecision[]
  finalMoney: number
  livesLeft: number
  mentorVerdict: string
}

const ReportCardScreen = ({
  onNext,
  onReplay,
  era,
  decisions,
  finalMoney,
  livesLeft,
  mentorVerdict,
}: Props) => {
  const tasks = era === "goldRush" ? goldRushTasks : greatDepressionTasks
  const eraLabel = era === "goldRush" ? "California Gold Rush" : "The Great Depression"
  const yearLabel = era === "goldRush" ? "1849" : "1929"
  const nextButtonText =
    era === "goldRush"
      ? "Jump to 1929 — The Great Depression"
      : "Finish Journey"

  const score = Math.round((decisions.filter((d) => d.good).length / tasks.length) * 100)
  const tasksPassed = `${decisions.filter((d) => d.good).length}/${tasks.length}`
  const livesLost = `${3 - livesLeft}`

  const startingMoney = era === "goldRush" ? 50 : 30
  const wealthGrowth = `${Math.round(((finalMoney - startingMoney) / startingMoney) * 100)}%`

  let grade = "F"
  if (score >= 90) grade = "A"
  else if (score >= 80) grade = "B+"
  else if (score >= 70) grade = "B"
  else if (score >= 60) grade = "C"

  const rank =
    era === "goldRush"
      ? score >= 80
        ? "Savvy Prospector"
        : "Learning Prospector"
      : score >= 80
        ? "Resilient Planner"
        : "Survival Thinker"

  const rankNote =
    score >= 80
      ? "Strong instincts under pressure"
      : "Good effort, room to grow"

  const decisionHistory = decisions.map((decision) => {
    const task = tasks.find((t) => t.id === decision.taskId)

    return {
      good: decision.good,
      task: task ? task.title : "Unknown Task",
      out: `${decision.moneyDelta >= 0 ? "+" : ""}${decision.moneyDelta} · Learned: ${task?.concept ?? "Unknown Concept"}`,
      outcomeText: decision.outcomeText,
    }
  })

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", background: cream }}>

      {/* Header */}
      <div style={{ padding: "44px 22px 18px", borderBottom: `1px solid ${pink}18`,
        flexShrink: 0, background: `linear-gradient(180deg,${white} 0%,transparent 100%)` }}>
        <div style={{ fontSize: 20, fontWeight: 900, color: pink, letterSpacing: 2,
          textTransform: "uppercase", marginBottom: 4,
          display: "flex", alignItems: "center", gap: 8 }}>
          <Trophy size={20} color={pink} /> Era Complete!
        </div>
        <div style={{ fontSize: 11, color: muted, letterSpacing: 1 }}>
          {eraLabel} · {yearLabel} · Your Financial Report
        </div>
      </div>

      <div style={{ flex: 1, padding: "20px 22px", overflowY: "auto",
        display: "flex", flexDirection: "column", gap: 16 }}>

        {/* Score circle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, marginBottom: 4 }}>
          <div style={{
            width: 92, height: 92, borderRadius: "50%",
            background: white, border: `3.5px solid ${pink}50`,
            boxShadow: `0 0 26px ${pink}22`,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: pink, lineHeight: 1 }}>{score}</div>
            <div style={{ fontSize: 9, color: muted, letterSpacing: 1, marginTop: 2 }}>SCORE</div>
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: pink }}>{grade}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: dark }}>{rank}</div>
            <div style={{ fontSize: 11, color: muted, marginTop: 2 }}>{rankNote}</div>
          </div>
        </div>

        {/* Stat grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { val: `$${finalMoney}`, lbl: "Final Wealth",  c: goodGreen },
            { val: tasksPassed,      lbl: "Tasks Passed",  c: dark      },
            { val: livesLost,        lbl: "Life Lost",     c: badRed    },
            { val: wealthGrowth,     lbl: "Wealth Growth", c: goodGreen },
          ].map(({ val, lbl, c }) => (
            <div key={lbl} style={{
              background: white, border: `1.5px solid ${pink}22`,
              borderRadius: 14, padding: 14, textAlign: "center",
              boxShadow: `0 4px 14px ${pink}09`,
            }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: c, marginBottom: 3 }}>{val}</div>
              <div style={{ fontSize: 10, color: muted }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* AI mentor verdict */}
        <div style={{
          background: white, border: `1.5px solid ${pink}28`,
          borderRadius: 16, padding: 16, boxShadow: `0 4px 16px ${pink}10`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{
              width: 30, height: 30,
              background: `linear-gradient(135deg,${pink},${pinkDark})`,
              borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <GraduationCap size={14} color={white} />
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: pink, textTransform: "uppercase", fontWeight: 800 }}>
              Mentor's Verdict · Gemini AI
            </div>
          </div>
          <div style={{ fontSize: 13, color: medium, lineHeight: 1.75 }}>
            {mentorVerdict}
          </div>
        </div>

        {/* Decision timeline */}
        <div>
          <div style={{ fontSize: 10, letterSpacing: 3, color: pink, textTransform: "uppercase",
            marginBottom: 12, fontWeight: 800 }}>Decision History</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {decisionHistory.map(({ good, task, out, outcomeText }, i, arr) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 16, flexShrink: 0 }}>
                  <div style={{
                    width: 12, height: 12, borderRadius: "50%", marginTop: 3, flexShrink: 0,
                    border: `2px solid ${good ? goodGreen : badRed}`,
                    background: `${good ? goodGreen : badRed}22`,
                  }} />
                  {i < arr.length - 1 && (
                    <div style={{ width: 1, flex: 1, minHeight: 18, background: `${pink}22`, margin: "2px 0" }} />
                  )}
                </div>
                <div style={{ paddingBottom: 16, flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: dark, marginBottom: 2 }}>{task}</div>
                  <div style={{ fontSize: 11, color: muted, marginBottom: 3 }}>{good ? "✓" : "✗"} {out}</div>
                  <div style={{ fontSize: 11, color: medium, lineHeight: 1.55 }}>{outcomeText}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next era button */}
        <button onClick={onNext} style={{
          background: `linear-gradient(135deg,${pink},${pinkDark})`,
          color: white, border: "none", padding: 14, borderRadius: 14,
          fontSize: 14, fontWeight: 800, cursor: "pointer",
          letterSpacing: 1, boxShadow: `0 6px 22px ${pink}45`,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          transition: "all 0.2s",
        }}>
          <Zap size={16} /> {nextButtonText}
        </button>

        {/* Replay button */}
        <button onClick={onReplay} style={{
          background: "transparent", border: `1.5px solid ${pink}38`, color: pink,
          padding: 12, borderRadius: 14, fontSize: 13, fontWeight: 700,
          cursor: "pointer", width: "100%", transition: "all 0.2s",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <RotateCcw size={14} /> Play Again
        </button>
      </div>
    </div>
  )
}

export default ReportCardScreen