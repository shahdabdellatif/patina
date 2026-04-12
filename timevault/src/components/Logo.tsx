
import { useState } from "react"
import { pink, yellow, cream, pinkLight } from "../tokens"

// Wave path extracted verbatim from Patina_finalll.svg (viewBox 0 0 375 375)
const WAVE_PATH =
  "M 230.304688 246.890625 " +
  "C 222.191406 246.890625 218.117188 241.269531 214.84375 236.753906 " +
  "C 211.648438 232.34375 209.476562 229.640625 205.304688 229.640625 " +
  "C 201.132812 229.640625 198.960938 232.34375 195.765625 236.753906 " +
  "C 192.496094 241.269531 188.421875 246.890625 180.304688 246.890625 " +
  "C 172.191406 246.890625 168.117188 241.269531 164.84375 236.753906 " +
  "C 161.648438 232.34375 159.480469 229.640625 155.304688 229.640625 " +
  "C 151.132812 229.640625 148.964844 232.34375 145.765625 236.753906 " +
  "C 142.496094 241.269531 138.421875 246.890625 130.308594 246.890625 " +
  "C 122.191406 246.890625 118.117188 241.269531 114.847656 236.753906 " +
  "C 111.652344 232.34375 109.480469 229.640625 105.308594 229.640625 " +
  "L 105.308594 222.328125 " +
  "C 113.421875 222.328125 117.496094 227.949219 120.769531 232.464844 " +
  "C 123.964844 236.875 126.132812 239.578125 130.304688 239.578125 " +
  "C 134.480469 239.578125 136.648438 236.875 139.847656 232.464844 " +
  "C 143.117188 227.949219 147.191406 222.328125 155.304688 222.328125 " +
  "C 163.421875 222.328125 167.496094 227.949219 170.765625 232.464844 " +
  "C 173.960938 236.875 176.132812 239.578125 180.304688 239.578125 " +
  "C 184.476562 239.578125 186.648438 236.875 189.84375 232.464844 " +
  "C 193.117188 227.949219 197.191406 222.328125 205.304688 222.328125 " +
  "C 213.421875 222.328125 217.492188 227.949219 220.765625 232.464844 " +
  "C 223.960938 236.875 226.132812 239.578125 230.304688 239.578125 " +
  "C 234.476562 239.578125 236.648438 236.875 239.84375 232.464844 " +
  "C 243.117188 227.949219 247.191406 222.328125 255.304688 222.328125 " +
  "L 255.304688 229.640625 " +
  "C 251.132812 229.640625 248.964844 232.34375 245.765625 236.753906 " +
  "C 242.496094 241.269531 238.421875 246.890625 230.304688 246.890625 Z"

const PARTICLES = [
  { cx: 82,  cy: 148, r: 3.2, delay: "0s",   dur: "2.6s" },
  { cx: 290, cy: 138, r: 2.4, delay: "0.4s", dur: "3.1s" },
  { cx: 62,  cy: 222, r: 2.8, delay: "0.2s", dur: "2.3s" },
  { cx: 308, cy: 208, r: 2.0, delay: "0.7s", dur: "3.8s" },
  { cx: 180, cy: 120, r: 2.5, delay: "0.1s", dur: "2.9s" },
  { cx: 155, cy: 272, r: 2.1, delay: "0.5s", dur: "3.4s" },
  { cx: 248, cy: 262, r: 2.8, delay: "0.3s", dur: "2.5s" },
]

interface Props {
  size?: number
}

const Logo = ({ size = 220 }: Props) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: size,
        height: size,
        cursor: "pointer",
        userSelect: "none",
        transition: "transform 0.5s cubic-bezier(.34,1.56,.64,1), filter 0.5s ease",
        transform: hovered ? "scale(1.07)" : "scale(1)",
        filter: hovered
          ? `drop-shadow(0 10px 36px ${pink}66)`
          : `drop-shadow(0 5px 18px ${pink}33)`,
      }}
    >
      {/* Layer 1: Base SVG image */}
      <img
        src="./assets/Patina_finalll.svg"
        alt="patina"
        draggable={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          animation: hovered ? "none" : "logo-pulse 4s ease-in-out infinite",
        }}
      />

      {/* Layer 2: Animation overlay */}
      <svg
        viewBox="0 0 375 375"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="patina-shimmer-grad" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
            <stop offset="0%"   stopColor="#c9a820" stopOpacity="0" />
            <stop offset="25%"  stopColor="#ffe886" stopOpacity="0" />
            <stop offset="45%"  stopColor="#fff8d8" stopOpacity="1" />
            <stop offset="55%"  stopColor="#ffe886" stopOpacity="0.9" />
            <stop offset="75%"  stopColor="#c9a820" stopOpacity="0" />
            <stop offset="100%" stopColor="#c9a820" stopOpacity="0" />
            <animateTransform attributeName="gradientTransform" type="translate"
              from="-1.4 0" to="1.4 0" dur="2.2s" repeatCount="indefinite" />
          </linearGradient>
          <clipPath id="patina-text-area">
            <rect x="88" y="154" width="192" height="74" rx="6" />
          </clipPath>
          <clipPath id="patina-wave-area">
            <rect x="58" y="212" width="260" height="44" />
          </clipPath>
        </defs>

        {/* Shimmer over text */}
        <rect x="88" y="154" width="192" height="74"
          fill="url(#patina-shimmer-grad)" clipPath="url(#patina-text-area)"
          opacity="0.82" style={{ mixBlendMode: "overlay" }} />

        {/* Wave layers */}
        <g clipPath="url(#patina-wave-area)">
          <g style={{ animation: hovered ? "wave-hover 1.5s ease-in-out infinite" : "wave-idle 3.5s ease-in-out infinite" }}>
            <path d={WAVE_PATH} fill={pink} fillOpacity="0.95" />
          </g>
          <g style={{ animation: hovered ? "wave-hover 1.5s ease-in-out infinite reverse" : "wave-idle 3.5s ease-in-out infinite reverse", animationDelay: "0.2s" }}>
            <path d={WAVE_PATH} fill={yellow} fillOpacity="0.5" transform="translate(10,5)" />
          </g>
          <g style={{ animation: hovered ? "wave-hover 2.1s ease-in-out infinite" : "wave-idle 4.5s ease-in-out infinite", animationDelay: "0.35s" }}>
            <path d={WAVE_PATH} fill={cream} fillOpacity="0.35" transform="translate(-8,8)" />
          </g>
        </g>

        {/* Particles */}
        {PARTICLES.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={yellow}
            opacity={hovered ? 0.9 : 0.35} style={{ transition: "opacity 0.5s ease" }}>
            <animate attributeName="r" values={`${p.r};${p.r * 1.75};${p.r}`}
              dur={p.dur} begin={p.delay} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.35;0.88;0.35"
              dur={p.dur} begin={p.delay} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Hover ring */}
        {hovered && (
          <rect x="7" y="7" width="361" height="361" rx="22" fill="none"
            stroke={pink} strokeWidth="1.8" strokeDasharray="9 6" opacity="0.65"
            style={{ transformOrigin: "187.5px 187.5px", animation: "ring-spin 14s linear infinite" }} />
        )}

        {/* Bottom glow */}
        {hovered && (
          <ellipse cx="180" cy="250" rx="82" ry="13" fill={pink} opacity="0.18">
            <animate attributeName="opacity" values="0.1;0.28;0.1" dur="1.5s" repeatCount="indefinite" />
          </ellipse>
        )}
      </svg>
    </div>
  )
}

export default Logo