
import { useState } from "react"
import { Heart, DollarSign, ShoppingCart, Hammer, GraduationCap } from "lucide-react"
import { cream, pink, pinkLight, pinkDark, yellow, yellowDark, dark, medium, muted, white } from "../tokens"
import CharacterAlex from "../components/CharacterAlex"

interface Props {
  onMentor: () => void
  onResult: () => void
}

const TaskScreen = ({ onMentor, onResult }: Props) => {
  const [hovered, setHovered] = useState<number | null>(null)

  const reactions = [
    { text: '"Spend nearly half our savings… risky, but maybe I need it to mine?"',    mood: "Unsure"   },
    { text: '"Maybe I can talk them down. Can\'t hurt to try negotiating, right?"',     mood: "Thinking" },
    { text: '"Save the money but mine with my hands… that\'s going to be real rough."', mood: "Worried"  },
  ]

  const current = hovered !== null
    ? reactions[hovered]
    : { text: '"$18 for a pickaxe?! That\'s almost half our money… I don\'t know what to do."', mood: "Nervous" }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", background: cream }}>

      {/* ── TOP BAR (swap for <GameHeader /> when Dev 1 is done) ── */}
      <div style={{ padding: "44px 20px 14px", borderBottom: `1px solid ${pink}20`,
        flexShrink: 0, background: white }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2].map(i => (
              <Heart key={i} size={19} color={pink}
                fill={i < 2 ? pink : "none"} opacity={i < 2 ? 1 : 0.3} />
            ))}
          </div>
          <div style={{
            background: `${yellow}70`, border: `1.5px solid ${yellowDark}50`,
            color: dark, padding: "5px 14px", borderRadius: 20,
            fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 5,
          }}>
            <DollarSign size={13} strokeWidth={2.5} /> 50
          </div>
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 4,
              background: i === 0 ? pink : i === 1 ? `${pink}55` : `${pink}18`,
              transition: "background 0.3s",
            }} />
          ))}
        </div>
      </div>

      {/* ── CHARACTER PANEL ── */}
      <div style={{
        background: `${pinkLight}45`, borderBottom: `1px solid ${pink}20`,
        padding: "14px 18px", display: "flex", alignItems: "center",
        gap: 14, flexShrink: 0,
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, width: 66 }}>
          <CharacterAlex worried={true} />
          <div style={{ fontSize: 9, color: pinkDark, fontWeight: 800, letterSpacing: 1, marginTop: 3 }}>ELIAS</div>
          <div style={{ fontSize: 8, color: muted }}>Prospector</div>
        </div>
        <div style={{
          flex: 1, background: white, border: `1.5px solid ${pink}30`,
          borderRadius: "14px 14px 14px 4px", padding: "11px 14px",
          position: "relative", boxShadow: `0 4px 14px ${pink}12`,
        }}>
          <div style={{ position: "absolute", left: -8, bottom: 18,
            borderTop: "6px solid transparent", borderBottom: "6px solid transparent",
            borderRight: `8px solid ${pink}30` }} />
          <div style={{ fontSize: 9, color: pink, fontWeight: 800, letterSpacing: 1.5, marginBottom: 5 }}>ELIAS</div>
          <div style={{ fontSize: 12, color: medium, lineHeight: 1.55, fontStyle: "italic" }}>
            {current.text}
          </div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 4, marginTop: 7,
            background: `${pink}12`, border: `1px solid ${pink}30`,
            padding: "3px 9px", borderRadius: 10, fontSize: 10, color: pinkDark, fontWeight: 600,
          }}>{current.mood}</div>
        </div>
      </div>

      {/* ── TASK CONTENT (swap inner card + buttons for <TaskCard /> + <ChoiceButton /> when Dev 2 is done) ── */}
      <div style={{ flex: 1, padding: "16px 20px", overflowY: "auto",
        display: "flex", flexDirection: "column", gap: 13 }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 10, color: muted, letterSpacing: 2, textTransform: "uppercase" }}>
            Task 2 of 5
          </span>
          <span style={{
            background: `${yellow}65`, border: `1.5px solid ${yellowDark}40`,
            color: dark, padding: "3px 10px", borderRadius: 10,
            fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", gap: 5,
          }}>
            <Hammer size={10} /> Gold Rush
          </span>
        </div>

        {/* ── TaskCard (Dev 2) ── */}
        <div style={{
          background: `${yellow}35`, border: `1.5px solid ${yellowDark}35`,
          borderRadius: 18, padding: 18,
        }}>
          <div style={{ color: dark, marginBottom: 10 }}><ShoppingCart size={26} strokeWidth={1.5} /></div>
          <div style={{ fontSize: 16, fontWeight: 700, color: dark, marginBottom: 8 }}>
            The Supply Store Trap
          </div>
          <div style={{ fontSize: 13, color: medium, lineHeight: 1.7 }}>
            You've arrived in Sacramento. The local store is selling a pickaxe for{" "}
            <strong style={{ color: pinkDark }}>$18</strong> — back home it cost $2.
            Without it, mining is nearly impossible. You have $50 total.
            <br /><br />
            What do you do?
          </div>
        </div>

        <div style={{ fontSize: 10, letterSpacing: 2, color: muted, textTransform: "uppercase", fontWeight: 500 }}>
          Choose your action
        </div>

        {/* ── ChoiceButtons (Dev 2) ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { key: "A", text: "Buy the pickaxe at $18 — you need it to mine.",           action: onResult },
            { key: "B", text: "Offer $10 and negotiate — the merchant might accept.",     action: undefined },
            { key: "C", text: "Skip it — use your hands and save the money.",             action: undefined },
          ].map(({ key, text, action }, i) => (
            <button
              key={key}
              onClick={action}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === i ? white : `${white}90`,
                border: `1.5px solid ${hovered === i ? pink : `${pink}28`}`,
                borderRadius: 14, padding: "12px 14px",
                display: "flex", alignItems: "flex-start", gap: 12,
                cursor: "pointer", textAlign: "left", width: "100%",
                transition: "all 0.2s",
                transform: hovered === i ? "translateX(4px)" : "none",
                boxShadow: hovered === i ? `0 4px 18px ${pink}22` : "none",
              }}
            >
              <span style={{
                width: 28, height: 28, flexShrink: 0,
                background: hovered === i ? pink : `${pink}20`,
                color: hovered === i ? white : pink,
                borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 800, transition: "all 0.2s",
              }}>{key}</span>
              <span style={{ fontSize: 13, color: medium, lineHeight: 1.55, paddingTop: 4 }}>{text}</span>
            </button>
          ))}
        </div>

        {/* ── Mentor button (Dev 4) ── */}
        <button onClick={onMentor} style={{
          background: "transparent",
          border: `1.5px dashed ${pink}55`,
          color: pinkDark, borderRadius: 14, padding: 12, fontSize: 12.5,
          cursor: "pointer", display: "flex", alignItems: "center",
          justifyContent: "center", gap: 8,
          animation: "glow-pulse 2.5s ease-in-out infinite",
          transition: "all 0.3s", fontWeight: 600,
        }}>
          <GraduationCap size={16} /> Ask Professor Chronos for a hint
        </button>
      </div>
    </div>
  )
}

export default TaskScreen