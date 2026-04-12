

import { RotateCcw, GraduationCap, Trophy, Zap } from "lucide-react"
import { cream, pink, pinkDark, yellow, dark, medium, muted, white, goodGreen, badRed } from "../tokens"

interface Props {
  onNext:   () => void
  onReplay: () => void
}

const ReportCardScreen = ({ onNext, onReplay }: Props) => (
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
        California Gold Rush · 1849 · Your Financial Report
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
          <div style={{ fontSize: 30, fontWeight: 900, color: pink, lineHeight: 1 }}>78</div>
          <div style={{ fontSize: 9, color: muted, letterSpacing: 1, marginTop: 2 }}>SCORE</div>
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: pink }}>B+</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: dark }}>Savvy Prospector</div>
          <div style={{ fontSize: 11, color: muted, marginTop: 2 }}>Good instincts, room to grow</div>
        </div>
      </div>

      {/* Stat grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { val: "$148", lbl: "Final Wealth",  c: goodGreen },
          { val: "4/5",  lbl: "Tasks Passed",  c: dark      },
          { val: "1",    lbl: "Life Lost",      c: badRed    },
          { val: "196%", lbl: "Wealth Growth",  c: goodGreen },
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

      {/* AI mentor verdict — replace inner text with generateReportSummary() output */}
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
        {/* TODO Dev 4: replace this static text with generateReportSummary() */}
        <div style={{ fontSize: 13, color: medium, lineHeight: 1.75 }}>
          You showed strong instincts with supply-and-demand awareness — buying the pickaxe
          was the right call. However, holding your gold too long cost you $22 when prices
          dipped. Remember:{" "}
          <span style={{ color: pinkDark, fontWeight: 700 }}>
            timing the market is risky, but time in the market builds wealth.
          </span>
        </div>
      </div>

      {/* Decision timeline — wire to decisions[] from Zustand store */}
      <div>
        <div style={{ fontSize: 10, letterSpacing: 3, color: pink, textTransform: "uppercase",
          marginBottom: 12, fontWeight: 800 }}>Decision History</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[
            { good: true,  task: "Chose the Overland Trail",          out: "Saved $30 · Learned: Opportunity Cost" },
            { good: true,  task: "Bought the pickaxe at $18",          out: "Earned $60 · Learned: ROI"            },
            { good: false, task: "Held gold waiting for higher prices", out: "Lost $22 · Lesson: Market Timing"     },
            { good: true,  task: "Declined the partnership deal",       out: "Kept 100% profit · Learned: Negotiation" },
            { good: true,  task: "Diversified: tools + provisions",     out: "Survived emergency · Learned: Diversification" },
          ].map(({ good, task, out }, i, arr) => (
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
                <div style={{ fontSize: 11, color: muted }}>{good ? "✓" : "✗"} {out}</div>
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
        <Zap size={16} /> Jump to 1929 — The Great Depression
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

export default ReportCardScreen