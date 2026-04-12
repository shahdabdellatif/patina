import { cream, pinkLight, pink, yellow, dark } from "../tokens";

const PhoneFrame = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: "relative" }}>
    <div style={{
      width: 375, height: 780, background: cream,
      borderRadius: 48, border: `2.5px solid ${pinkLight}`,
      boxShadow: `0 0 0 1px ${pink}18, 0 30px 80px ${pink}28, 0 0 60px ${yellow}40`,
      position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      {/* Notch */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 120, height: 28, background: dark,
        borderRadius: "0 0 18px 18px", zIndex: 50,
      }} />
      {/* Side button */}
      <div style={{
        position: "absolute", right: -4, top: 120,
        width: 4, height: 60, background: pinkLight,
        borderRadius: "0 4px 4px 0",
      }} />
      {children}
    </div>
  </div>
);

export default PhoneFrame;
