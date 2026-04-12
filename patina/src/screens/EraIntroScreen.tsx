import { ArrowLeft, ArrowRight } from "lucide-react"
import { cream, pink, pinkDark, yellow, dark, medium, muted, white } from "../tokens"

interface Props {
  era: "goldRush" | "greatDepression"
  onBack: () => void
  onStart: () => void
}

const EraIntroScreen = ({ era, onBack, onStart }: Props) => {
  const config =
    era === "goldRush"
      ? {
          eraName: "California Gold Rush",
          year: "1849",
          emoji: "⛏️",
          character: "Elias",
          role: "Young prospector",
          intro:
            "The farm is failing. Your mother needs medicine. Then word spreads: gold has been found in California.",
          description:
            "You are Elias, a young man leaving everything behind for one desperate chance at a better future. Every mile west will test your patience, your instincts, and your money choices.",
          stakes:
            "Will you build wealth through smart risks — or lose everything chasing fast fortune?",
        }
      : {
          eraName: "The Great Depression",
          year: "1929",
          emoji: "📉",
          character: "Margaret",
          role: "Dress shop owner",
          intro:
            "The market crashes. Banks begin to fail. Customers disappear. Fear settles over the city like fog.",
          description:
            "You are Margaret, a small business owner trying to protect your shop, your savings, and your family as the economy collapses around you. Every dollar now carries consequences.",
          stakes:
            "Can you stay calm, protect what matters, and survive one of history’s hardest financial eras?",
        }

  return (
    <div
      style={{
        background: cream,
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 380,
            height: 380,
            background: yellow,
            borderRadius: "50%",
            filter: "blur(70px)",
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 340,
            height: 340,
            background: pink,
            borderRadius: "50%",
            filter: "blur(65px)",
            opacity: 0.55,
          }}
        />
      </div>

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "40px 20px",
          position: "relative",
          zIndex: 2,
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
            marginBottom: 22,
            alignSelf: "flex-start",
          }}
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: 34 }}>
            <div
              style={{
                background: `linear-gradient(135deg, ${pink}, ${pinkDark})`,
                color: white,
                width: 88,
                height: 88,
                borderRadius: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                margin: "0 auto 22px",
                boxShadow: `0 8px 24px ${pink}50`,
              }}
            >
              {config.emoji}
            </div>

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
              {config.year}
            </div>

            <h1
              style={{
                fontSize: 30,
                fontWeight: 900,
                color: dark,
                marginBottom: 10,
                lineHeight: 1.15,
              }}
            >
              {config.eraName}
            </h1>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: white,
                border: `1.5px solid ${pink}25`,
                borderRadius: 999,
                padding: "7px 14px",
                fontSize: 12,
                color: medium,
                marginBottom: 20,
                boxShadow: `0 4px 12px ${pink}10`,
              }}
            >
              <strong style={{ color: pinkDark }}>{config.character}</strong>
              <span>·</span>
              <span>{config.role}</span>
            </div>

            <p
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: pinkDark,
                lineHeight: 1.7,
                maxWidth: 430,
                margin: "0 auto 14px",
              }}
            >
              {config.intro}
            </p>

            <p
              style={{
                fontSize: 14,
                color: medium,
                lineHeight: 1.8,
                maxWidth: 430,
                margin: "0 auto 14px",
              }}
            >
              {config.description}
            </p>

            <p
              style={{
                fontSize: 13,
                color: muted,
                lineHeight: 1.7,
                maxWidth: 400,
                margin: "0 auto",
              }}
            >
              {config.stakes}
            </p>
          </div>

          <button
            onClick={onStart}
            style={{
              background: `linear-gradient(135deg, ${pink} 0%, ${pinkDark} 100%)`,
              color: white,
              border: "none",
              padding: "17px 48px",
              borderRadius: 50,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 12,
              boxShadow: `0 8px 30px ${pink}55, 0 2px 8px ${pink}30`,
              transition: "all 0.25s",
            }}
          >
            Begin Journey <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      </main>
    </div>
  )
}

export default EraIntroScreen
