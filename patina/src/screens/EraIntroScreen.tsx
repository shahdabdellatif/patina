
import { ArrowRight, MapPin, DollarSign, Target, Heart } from "lucide-react"
import { cream, pink, pinkLight, pinkDark, yellow, yellowDark, dark, medium, muted, white } from "../tokens"
import { Hammer } from "lucide-react"

interface Props {
  onStart: () => void
}

const EraIntroScreen = ({ onStart }: Props) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", background: cream }}>
    {/* Hero header */}
    <div style={{
      height: 232, flexShrink: 0,
      background: `linear-gradient(145deg, ${pinkLight} 0%, ${yellow} 100%)`,
      position: "relative", display: "flex", flexDirection: "column",
      justifyContent: "flex-end", padding: "20px 22px 18px", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", right: 14, top: 28, opacity: 0.14, color: dark }}>
        <Hammer size={96} strokeWidth={1.2} />
      </div>
      <div style={{ position: "absolute", top: -35, left: -35, width: 160, height: 160,
        borderRadius: "50%", background: pink, opacity: 0.12 }} />
      <div style={{ position: "absolute", bottom: -20, right: 80, width: 90, height: 90,
        borderRadius: "50%", background: yellow, opacity: 0.3 }} />

      <div style={{
        background: pink, color: white, padding: "5px 14px",
        borderRadius: 20, fontSize: 10, fontWeight: 800, letterSpacing: 2,
        width: "fit-content", marginBottom: 10,
        display: "flex", alignItems: "center", gap: 6,
        boxShadow: `0 4px 12px ${pink}50`,
      }}>
        <MapPin size={10} /> ERA 1 · 1849
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: dark, lineHeight: 1.2, margin: 0 }}>
        The California<br />Gold Rush
      </h2>
    </div>

    {/* Body */}
    <div style={{ flex: 1, padding: "20px 22px", overflowY: "auto",
      display: "flex", flexDirection: "column", gap: 18 }}>

      <div>
        <div style={{ fontSize: 10, letterSpacing: 3, color: pink, textTransform: "uppercase",
          marginBottom: 6, fontWeight: 800 }}>Your Story</div>
        <p style={{ fontSize: 13.5, color: medium, lineHeight: 1.8, margin: 0 }}>
          A fire swept through your family's home in Philadelphia, leaving you with nothing
          but $50 and a broken spirit. Then came the news — gold discovered at Sutter's Mill, California.
          <br /><br />
          Thousands are heading west. This is your one shot to rebuild everything. But the
          journey is treacherous, and California is no fairy tale. Every dollar counts.
        </p>
      </div>

      <div>
        <div style={{ fontSize: 10, letterSpacing: 3, color: pink, textTransform: "uppercase",
          marginBottom: 8, fontWeight: 800 }}>Skills You'll Learn</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {["Budgeting", "Opportunity Cost", "Supply & Demand", "Risk vs. Reward", "Market Timing"].map(s => (
            <span key={s} style={{
              background: `${yellow}55`, border: `1.5px solid ${yellowDark}40`,
              color: dark, padding: "5px 13px", borderRadius: 20, fontSize: 11, fontWeight: 600,
            }}>{s}</span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 10 }}>
        {[
          { icon: <DollarSign size={18} color={pink} />, val: "$50", lbl: "Starting Fund" },
          { icon: <Target     size={18} color={pink} />, val: "5",   lbl: "Challenges"   },
          { icon: <Heart      size={18} color={pink} />, val: "3",   lbl: "Lives"        },
        ].map(({ icon, val, lbl }) => (
          <div key={lbl} style={{
            flex: 1, background: white, border: `1.5px solid ${pink}25`,
            borderRadius: 14, padding: 14, textAlign: "center",
            boxShadow: `0 4px 14px ${pink}12`,
          }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 5 }}>{icon}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: dark, marginBottom: 2 }}>{val}</div>
            <div style={{ fontSize: 10, color: muted }}>{lbl}</div>
          </div>
        ))}
      </div>

      <button onClick={onStart} style={{
        background: `linear-gradient(135deg, ${pink}, ${pinkDark})`,
        color: white, border: "none", padding: 15, borderRadius: 16,
        fontSize: 15, fontWeight: 800, cursor: "pointer", letterSpacing: 1,
        boxShadow: `0 6px 22px ${pink}45`,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        transition: "all 0.2s",
      }}>
        Start the Journey <ArrowRight size={16} />
      </button>
    </div>
  </div>
)

export default EraIntroScreen