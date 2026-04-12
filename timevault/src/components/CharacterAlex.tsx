// ═══════════════════════════════════════════════════════
//   COMPONENT — CharacterAlex
//   Usage: <CharacterAlex worried={true} />
// ═══════════════════════════════════════════════════════

import { yellow } from "../tokens"

interface Props {
  worried?: boolean
}

const CharacterAlex = ({ worried = false }: Props) => (
  <svg width="58" height="85" viewBox="0 0 58 85" fill="none">
    <rect x="17" y="5"  width="24" height="17" rx="4" fill="#8B6914" />
    <rect x="17" y="18" width="24" height="4"  rx="1" fill={yellow} opacity="0.7" />
    <rect x="11" y="20" width="36" height="6"  rx="3" fill="#7A5810" />
    <ellipse cx="29" cy="38" rx="17" ry="15" fill="#F4C27A" />
    <ellipse cx="29" cy="37" rx="15" ry="13" fill="#F9D99A" />
    <path d={worried ? "M20 32 Q23 29 26 32" : "M20 33 Q23 31 26 33"}
          stroke="#8B6914" strokeWidth="1.8" strokeLinecap="round" fill="none"
          transform={worried ? "rotate(-6,23,31)" : ""} />
    <path d={worried ? "M32 32 Q35 29 38 32" : "M32 33 Q35 31 38 33"}
          stroke="#8B6914" strokeWidth="1.8" strokeLinecap="round" fill="none"
          transform={worried ? "rotate(6,35,31)" : ""} />
    <ellipse cx="23" cy="36" rx="3" ry={worried ? 2.5 : 3} fill="#2d1f3d" />
    <ellipse cx="35" cy="36" rx="3" ry={worried ? 2.5 : 3} fill="#2d1f3d" />
    <circle cx="24.2" cy="34.8" r="1.2" fill="white" opacity="0.8" />
    <circle cx="36.2" cy="34.8" r="1.2" fill="white" opacity="0.8" />
    <ellipse cx="18" cy="42" rx="5" ry="3" fill="#E87060" opacity="0.22" />
    <ellipse cx="40" cy="42" rx="5" ry="3" fill="#E87060" opacity="0.22" />
    {worried
      ? <path d="M24 46 Q29 42 34 46" stroke="#C07040" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      : <path d="M24 44 Q29 48 34 44" stroke="#C07040" strokeWidth="1.8" strokeLinecap="round" fill="none" />}
    <rect x="17" y="53" width="24" height="22" rx="4" fill="#4a5568" />
    <rect x="21" y="53" width="5"  height="22" rx="2" fill={yellow} opacity="0.4" />
    <rect x="32" y="53" width="5"  height="22" rx="2" fill={yellow} opacity="0.4" />
    <rect x="22.5" y="57" width="13" height="9" rx="2" fill="#3a4252" />
    <rect x="26" y="59" width="6"  height="2" rx="1" fill={yellow} opacity="0.7" />
    <rect x="27.5" y="61" width="3" height="4" rx="0.5" fill={yellow} opacity="0.7" />
    <rect x="19" y="73" width="9"  height="9" rx="3" fill="#2d3a1e" />
    <rect x="30" y="73" width="9"  height="9" rx="3" fill="#2d3a1e" />
    <rect x="18" y="80" width="11" height="5" rx="2" fill="#1a1a2a" />
    <rect x="29" y="80" width="11" height="5" rx="2" fill="#1a1a2a" />
  </svg>
)

export default CharacterAlex