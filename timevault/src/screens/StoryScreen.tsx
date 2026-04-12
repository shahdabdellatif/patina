import { Coins } from "lucide-react"
import { cream, pink, pinkDark, yellow, dark, medium, muted, white } from "../tokens"
import { goldRushTasks } from "../data/goldRush"
import { greatDepressionTasks } from "../data/greatDepression"

const StoryScreen = ({
  era,
  episodeIndex,
  totalMoney,
  onChoose,
}: any) => {
  const tasks = era === "goldRush" ? goldRushTasks : greatDepressionTasks
  const playerName = era === "goldRush" ? "Elias" : "Margaret"
  const eraName = era === "goldRush" ? "California Gold Rush" : "The Great Depression"

  const task = tasks[episodeIndex]

  if (!task) {
    return <div style={{ padding: 20 }}>No story found.</div>
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: cream,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "38px 22px 18px",
          borderBottom: `1px solid ${pink}18`,
          flexShrink: 0,
          background: `linear-gradient(180deg,${white} 0%,transparent 100%)`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: muted,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 8,
            fontWeight: 800,
          }}
        >
          {eraName} · Episode {episodeIndex + 1} of {tasks.length}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: pinkDark,
                lineHeight: 1.2,
                marginBottom: 4,
              }}
            >
              {task.emoji} {task.title}
            </div>

            <div style={{ fontSize: 12, color: muted }}>
              {playerName}'s story
            </div>
          </div>

          <div
            style={{
              background: white,
              border: `1.5px solid ${yellow}55`,
              borderRadius: 999,
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              gap: 6,
              boxShadow: `0 4px 14px ${yellow}18`,
              flexShrink: 0,
            }}
          >
            <Coins size={14} color={pinkDark} />
            <span style={{ fontSize: 12, fontWeight: 800, color: dark }}>
              ${totalMoney}
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "22px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            background: white,
            border: `1.5px solid ${pink}22`,
            borderRadius: 18,
            padding: 18,
            boxShadow: `0 6px 20px ${pink}10`,
          }}
        >
          <div
            style={{
              fontSize: 10,
              letterSpacing: 2,
              color: pink,
              textTransform: "uppercase",
              marginBottom: 10,
              fontWeight: 800,
            }}
          >
            Story
          </div>

          <div
            style={{
              fontSize: 14,
              lineHeight: 1.9,
              color: medium,
              whiteSpace: "pre-line",
            }}
          >
            {task.scenario}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 2,
              color: pink,
              textTransform: "uppercase",
              marginBottom: 12,
              fontWeight: 800,
            }}
          >
            What do you do?
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {task.choices.map((choice: any, index: number) => (
              <button
                key={index}
                onClick={() => onChoose(task, choice)}
                style={{
                  background: white,
                  border: `1.5px solid ${pink}30`,
                  borderRadius: 16,
                  padding: "16px 14px",
                  textAlign: "left",
                  cursor: "pointer",
                  boxShadow: `0 4px 14px ${pink}10`,
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 900,
                    color: pinkDark,
                    marginBottom: 6,
                    letterSpacing: 1,
                  }}
                >
                  Choice {String.fromCharCode(65 + index)}
                </div>

                <div
                  style={{
                    fontSize: 13.5,
                    color: dark,
                    lineHeight: 1.7,
                    fontWeight: 600,
                  }}
                >
                  {choice.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoryScreen