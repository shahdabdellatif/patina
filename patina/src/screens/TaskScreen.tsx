import { Coins, GraduationCap } from "lucide-react"
import { cream, pink, pinkLight, pinkDark, yellow, dark, medium, muted, white } from "../tokens"
import { goldRushTasks } from "../data/goldRush"
import { greatDepressionTasks } from "../data/greatDepression"
import CharacterAlex from "../components/CharacterAlex"

interface Props {
  era: "goldRush" | "greatDepression"
  episodeIndex: number
  totalMoney: number
  onMentor: () => void
  onChoose: (task: any, choice: any) => void
}

const TaskScreen = ({
  era,
  episodeIndex,
  totalMoney,
  onMentor,
  onChoose,
}: Props) => {
  const tasks = era === "goldRush" ? goldRushTasks : greatDepressionTasks
  const task = tasks[episodeIndex]

  if (!task) return null

  const eraName = era === "goldRush" ? "California Gold Rush" : "The Great Depression"
  const playerName = era === "goldRush" ? "ELIAS" : "MARGARET"
  const playerRole = era === "goldRush" ? "Young Prospector" : "Dress Shop Owner"

  const chapterIntro =
    era === "goldRush"
      ? '"Every mile west costs something. Money, comfort, time — maybe even safety. I just have to choose carefully."'
      : '"Nothing feels certain anymore. If I make the wrong move now, it won’t just cost money — it could cost stability."'

  const mood = era === "goldRush" ? "Cautious" : "Under Pressure"

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", background: cream }}>

      {/* ── TOP BAR ── */}
      <div style={{
        padding: "44px 20px 14px",
        borderBottom: `1px solid ${pink}20`,
        flexShrink: 0,
        background: white
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: muted, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>
            Chapter {episodeIndex + 1} of {tasks.length}
          </div>

          <div style={{
            background: `${yellow}70`,
            border: `1.5px solid ${yellow}55`,
            color: dark,
            padding: "5px 14px",
            borderRadius: 20,
            fontSize: 13,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}>
            <Coins size={13} strokeWidth={2.5} /> {totalMoney}
          </div>
        </div>

        <div style={{ display: "flex", gap: 5 }}>
          {tasks.map((_: any, i: number) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 4,
                background:
                  i < episodeIndex
                    ? pink
                    : i === episodeIndex
                    ? `${pink}70`
                    : `${pink}18`,
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── CHARACTER PANEL ── */}
      <div style={{
        background: `${pinkLight}45`,
        borderBottom: `1px solid ${pink}20`,
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, width: 66 }}>
          <CharacterAlex worried={true} />
          <div style={{ fontSize: 9, color: pinkDark, fontWeight: 800, letterSpacing: 1, marginTop: 3 }}>
            {playerName}
          </div>
          <div style={{ fontSize: 8, color: muted }}>{playerRole}</div>
        </div>

        <div style={{
          flex: 1,
          background: white,
          border: `1.5px solid ${pink}30`,
          borderRadius: "14px 14px 14px 4px",
          padding: "11px 14px",
          position: "relative",
          boxShadow: `0 4px 14px ${pink}12`,
        }}>
          <div style={{
            position: "absolute",
            left: -8,
            bottom: 18,
            borderTop: "6px solid transparent",
            borderBottom: "6px solid transparent",
            borderRight: `8px solid ${pink}30`
          }} />
          <div style={{ fontSize: 9, color: pink, fontWeight: 800, letterSpacing: 1.5, marginBottom: 5 }}>
            {playerName}
          </div>
          <div style={{ fontSize: 12, color: medium, lineHeight: 1.55, fontStyle: "italic" }}>
            {chapterIntro}
          </div>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            marginTop: 7,
            background: `${pink}12`,
            border: `1px solid ${pink}30`,
            padding: "3px 9px",
            borderRadius: 10,
            fontSize: 10,
            color: pinkDark,
            fontWeight: 600,
          }}>
            {mood}
          </div>
        </div>
      </div>

      {/* ── STORY CONTENT ── */}
      <div style={{
        flex: 1,
        padding: "16px 20px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 13
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 10, color: muted, letterSpacing: 2, textTransform: "uppercase" }}>
            {eraName}
          </span>

          <span style={{
            background: `${yellow}65`,
            border: `1.5px solid ${yellow}55`,
            color: dark,
            padding: "3px 10px",
            borderRadius: 10,
            fontSize: 10,
            fontWeight: 700,
          }}>
            {task.concept}
          </span>
        </div>

        {/* ── STORY CARD ── */}
        <div style={{
          background: `${yellow}35`,
          border: `1.5px solid ${yellow}55`,
          borderRadius: 18,
          padding: 18,
        }}>
          <div style={{ fontSize: 22, marginBottom: 10 }}>{task.emoji}</div>

          <div style={{ fontSize: 16, fontWeight: 700, color: dark, marginBottom: 8 }}>
            {task.title}
          </div>

          <div style={{
            fontSize: 13,
            color: medium,
            lineHeight: 1.8,
            whiteSpace: "pre-line",
          }}>
            {task.scenario}
          </div>
        </div>

        <div style={{
          fontSize: 10,
          letterSpacing: 2,
          color: muted,
          textTransform: "uppercase",
          fontWeight: 500
        }}>
          Choose what happens next
        </div>

        {/* ── CHOICES ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {task.choices.map((choice: any, i: number) => (
            <button
              key={i}
              onClick={() => onChoose(task, choice)}
              style={{
                background: `${white}90`,
                border: `1.5px solid ${pink}28`,
                borderRadius: 14,
                padding: "12px 14px",
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
                transition: "all 0.2s",
              }}
            >
              <span style={{
                width: 28,
                height: 28,
                flexShrink: 0,
                background: `${pink}20`,
                color: pink,
                borderRadius: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 800,
              }}>
                {String.fromCharCode(65 + i)}
              </span>

              <span style={{
                fontSize: 13,
                color: medium,
                lineHeight: 1.55,
                paddingTop: 4
              }}>
                {choice.label}
              </span>
            </button>
          ))}
        </div>

        {/* ── MENTOR BUTTON ── */}
        <button
          onClick={onMentor}
          style={{
            background: "transparent",
            border: `1.5px dashed ${pink}55`,
            color: pinkDark,
            borderRadius: 14,
            padding: 12,
            fontSize: 12.5,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transition: "all 0.3s",
            fontWeight: 600,
          }}
        >
          <GraduationCap size={16} /> Ask Professor Chronos for a hint
        </button>
      </div>
    </div>
  )
}

export default TaskScreen
