import { RotateCcw, GraduationCap, Trophy, Zap } from "lucide-react"
import { cream, pink, pinkDark, dark, medium, muted, white, goodGreen, badRed } from "../tokens"
import { goldRushTasks } from "../data/goldRush"
import { greatDepressionTasks } from "../data/greatDepression"

const ReportCardScreen = ({
  onNext,
  onReplay,
  era,
  eraName,
  decisions,
  finalMoney,
  startingMoney,
  livesLeft,
  mentorVerdict,
  hasNextEra,
}: any) => {
  const tasks = era === "goldRush" ? goldRushTasks : greatDepressionTasks

  const choicesCompleted = `${decisions.length}/${tasks.length}`
  const livesSpent = `${3 - livesLeft}`
  const wealthGrowth = `${Math.round(((finalMoney - startingMoney) / startingMoney) * 100)}%`

  const reflectionTitle =
    era === "goldRush"
      ? finalMoney >= startingMoney
        ? "Fortune Faced with Caution"
        : "A Risky Road West"
      : finalMoney >= startingMoney
        ? "Steady Under Pressure"
        : "Survival Through Hard Times"

  const reflectionNote =
    era === "goldRush"
      ? "Your journey shows how risk, timing, and self-control shaped your outcome."
      : "Your journey shows how pressure, scarcity, and stability shaped your outcome."

  const decisionHistory = decisions.map((decision: any) => {
    const task = tasks.find((t: any) => t.id === decision.taskId)

    return {
      task: task ? task.title : "Unknown Episode",
      concept: task?.concept ?? "Unknown Concept",
      moneyText: `${decision.moneyDelta >= 0 ? "+" : ""}${decision.moneyDelta}`,
      outcomeText: decision.outcomeText,
    }
  })

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", background: cream }}>
      <div style={{
        padding: "44px 22px 18px",
        borderBottom: `1px solid ${pink}18`,
        flexShrink: 0,
        background: `linear-gradient(180deg,${white} 0%,transparent 100%)`
      }}>
        <div style={{
          fontSize: 20,
          fontWeight: 900,
          color: pink,
          letterSpacing: 2,
          textTransform: "uppercase",
          marginBottom: 4,
          display: "flex",
          alignItems: "center",
          gap: 8
        }}>
          <Trophy size={20} color={pink} /> You Did It!
        </div>
        <div style={{ fontSize: 11, color: muted, letterSpacing: 1 }}>
          {eraName} · Journey Summary
        </div>
      </div>

      <div style={{
        flex: 1,
        padding: "20px 22px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 18
      }}>
        {/* Reflection circle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, marginBottom: 4 }}>
          <div style={{
            width: 92,
            height: 92,
            borderRadius: "50%",
            background: white,
            border: `3.5px solid ${pink}50`,
            boxShadow: `0 0 26px ${pink}22`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: pink, lineHeight: 1 }}>
              {finalMoney}
            </div>
            <div style={{ fontSize: 9, color: muted, letterSpacing: 1, marginTop: 2 }}>
              MONEY LEFT
            </div>
          </div>

          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: pinkDark, lineHeight: 1.15 }}>
              {reflectionTitle}
            </div>
            <div style={{ fontSize: 13, color: muted, marginTop: 6, maxWidth: 180, lineHeight: 1.5 }}>
              {reflectionNote}
            </div>
          </div>
        </div>

        {/* Stat grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { val: `$${finalMoney}`, lbl: "Final Wealth", c: goodGreen },
            { val: choicesCompleted, lbl: "Choices Completed", c: dark },
            { val: livesSpent, lbl: "Lives Spent", c: badRed },
            { val: wealthGrowth, lbl: "Money Change", c: finalMoney >= startingMoney ? goodGreen : badRed },
          ].map(({ val, lbl, c }) => (
            <div
              key={lbl}
              style={{
                background: white,
                border: `1.5px solid ${pink}22`,
                borderRadius: 14,
                padding: 14,
                textAlign: "center",
                boxShadow: `0 4px 14px ${pink}09`,
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 800, color: c, marginBottom: 3 }}>{val}</div>
              <div style={{ fontSize: 10, color: muted }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Mentor verdict */}
        <div style={{
          background: white,
          border: `1.5px solid ${pink}28`,
          borderRadius: 16,
          padding: 16,
          boxShadow: `0 4px 16px ${pink}10`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{
              width: 30,
              height: 30,
              background: `linear-gradient(135deg,${pink},${pinkDark})`,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <GraduationCap size={14} color={white} />
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: pink, textTransform: "uppercase", fontWeight: 800 }}>
              Mentor's Reflection
            </div>
          </div>
          <div style={{ fontSize: 13, color: medium, lineHeight: 1.75 }}>
            {mentorVerdict}
          </div>
        </div>

        {/* Decision history */}
        <div>
          <div style={{
            fontSize: 10,
            letterSpacing: 3,
            color: pink,
            textTransform: "uppercase",
            marginBottom: 12,
            fontWeight: 800
          }}>
            Decision History
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {decisionHistory.map(({ task, concept, moneyText, outcomeText }: any, i: number, arr: any[]) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 16, flexShrink: 0 }}>
                  <div style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    marginTop: 3,
                    flexShrink: 0,
                    border: `2px solid ${pinkDark}`,
                    background: `${pink}22`,
                  }} />
                  {i < arr.length - 1 && (
                    <div style={{ width: 1, flex: 1, minHeight: 18, background: `${pink}22`, margin: "2px 0" }} />
                  )}
                </div>

                <div style={{ paddingBottom: 16, flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: dark, marginBottom: 2 }}>
                    {task}
                  </div>

                  <div style={{ fontSize: 11, color: muted, marginBottom: 3 }}>
                    {moneyText} · {concept}
                  </div>

                  <div style={{ fontSize: 11, color: medium, lineHeight: 1.55 }}>
                    {outcomeText}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onNext}
          style={{
            background: `linear-gradient(135deg,${pink},${pinkDark})`,
            color: white,
            border: "none",
            padding: 14,
            borderRadius: 14,
            fontSize: 14,
            fontWeight: 800,
            cursor: "pointer",
            letterSpacing: 1,
            boxShadow: `0 6px 22px ${pink}45`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <Zap size={16} /> {hasNextEra ? "Jump to The Great Depression" : "Finish Journey"}
        </button>

        <button
          onClick={onReplay}
          style={{
            background: "transparent",
            border: `1.5px solid ${pink}38`,
            color: pink,
            padding: 12,
            borderRadius: 14,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <RotateCcw size={14} /> Play Again
        </button>
      </div>
    </div>
  )
}

export default ReportCardScreen
