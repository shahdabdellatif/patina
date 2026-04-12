import { ArrowLeft, ArrowRight, Lock } from "lucide-react"
import { cream, pink, pinkLight, pinkDark, yellow, dark, medium, muted, white } from "../tokens"

interface Props {
  onBack: () => void
  onStartGoldRush: () => void
  onStartDepression: () => void
}

const StorySelectScreen = ({
  onBack,
  onStartGoldRush,
  onStartDepression,
}: Props) => {
  const stories = [
    {
      title: "California Gold Rush",
      year: "1849",
      emoji: "🪙",
      description: "Follow Elias west as he risks everything chasing fortune in California.",
      clickable: true,
      action: onStartGoldRush,
    },
    {
      title: "The Great Depression",
      year: "1929",
      emoji: "📉",
      description: "Walk through Margaret’s survival story as fear, banking panic, and scarcity reshape daily life.",
      clickable: true,
      action: onStartDepression,
    },
    {
      title: "Tulip Mania",
      year: "1637",
      emoji: "🌷",
      description: "Experience one of history’s earliest speculative bubbles and learn how hype distorts value.",
      clickable: false,
    },
    {
      title: "The Roaring Twenties Crash",
      year: "1929",
      emoji: "🏛️",
      description: "Step into a boom-to-bust market and see what happens when confidence turns into panic.",
      clickable: false,
    },
    {
      title: "Post-War Inflation Crisis",
      year: "1970s",
      emoji: "💸",
      description: "Manage rising prices, shrinking purchasing power, and the hard choices inflation creates.",
      clickable: false,
    },
  ]

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        background: cream,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "44px 22px 18px",
          borderBottom: `1px solid ${pink}18`,
          background: `linear-gradient(180deg,${white} 0%,transparent 100%)`,
          flexShrink: 0,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "transparent",
            border: "none",
            color: pinkDark,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            padding: 0,
            marginBottom: 14,
          }}
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div
          style={{
            fontSize: 11,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: pink,
            fontWeight: 800,
            marginBottom: 8,
          }}
        >
          Choose a Story
        </div>

        <h2
          style={{
            fontSize: 26,
            fontWeight: 900,
            color: pinkDark,
            lineHeight: 1.2,
            marginBottom: 8,
          }}
        >
          Pick a financial era
        </h2>

        <p
          style={{
            fontSize: 13,
            color: medium,
            lineHeight: 1.7,
            maxWidth: 320,
          }}
        >
          Each story teaches financial literacy through the choices, risks, and consequences of a major historical event.
        </p>
      </div>

      {/* Story cards */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "18px 20px 26px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {stories.map((story) => (
          <button
            key={story.title}
            onClick={story.clickable ? story.action : undefined}
            disabled={!story.clickable}
            style={{
              background: white,
              border: `1.5px solid ${story.clickable ? `${pink}30` : `${pink}18`}`,
              borderRadius: 18,
              padding: "18px 16px",
              textAlign: "left",
              cursor: story.clickable ? "pointer" : "not-allowed",
              boxShadow: story.clickable ? `0 6px 18px ${pink}10` : "none",
              opacity: story.clickable ? 1 : 0.65,
              transition: "all 0.2s",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
              <div>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{story.emoji}</div>

                <div
                  style={{
                    fontSize: 17,
                    fontWeight: 800,
                    color: dark,
                    marginBottom: 4,
                  }}
                >
                  {story.title}
                </div>

                <div
                  style={{
                    fontSize: 11,
                    color: muted,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    marginBottom: 8,
                    fontWeight: 700,
                  }}
                >
                  {story.year}
                </div>

                <div
                  style={{
                    fontSize: 13,
                    color: medium,
                    lineHeight: 1.7,
                    maxWidth: 260,
                  }}
                >
                  {story.description}
                </div>
              </div>

              <div
                style={{
                  marginTop: 4,
                  color: story.clickable ? pinkDark : muted,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {story.clickable ? <ArrowRight size={18} /> : <Lock size={16} />}
              </div>
            </div>

            {!story.clickable && (
              <div
                style={{
                  marginTop: 12,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: `${yellow}35`,
                  border: `1px solid ${yellow}55`,
                  color: dark,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                Coming Soon
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export default StorySelectScreen