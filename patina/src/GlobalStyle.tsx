import { pink, muted } from "./tokens";

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Nunito', 'Segoe UI', system-ui, sans-serif; }

    @keyframes spin         { to { transform: rotate(360deg);  } }
    @keyframes counter-spin { to { transform: rotate(-360deg); } }
    @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:.2} }
    @keyframes tdot     { 0%,100%{transform:translateY(0);opacity:.3} 50%{transform:translateY(-5px);opacity:1} }
    @keyframes pop      { 0%{transform:scale(0);opacity:0} 100%{transform:scale(1);opacity:1} }
    @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes glow-pulse {
      0%,100%{ box-shadow:0 0 0 0 ${pink}30; border-color:${pink}50; }
      50%    { box-shadow:0 0 12px 2px ${pink}20; border-color:${pink}; }
    }
    @keyframes splash-in  { 0%{opacity:0;transform:scale(.92)} 100%{opacity:1;transform:scale(1)} }
    @keyframes splash-out { 0%{opacity:1;transform:scale(1)} 100%{opacity:0;transform:scale(1.04)} }
    @keyframes splash-logo-intro {
      0%   { opacity:0; transform:perspective(1200px) translateY(120px) scale(.38) rotateX(22deg) rotateY(-10deg); filter:blur(18px) saturate(.75) }
      35%  { opacity:1; transform:perspective(1200px) translateY(-20px) scale(1.12) rotateX(-6deg) rotateY(3deg); filter:blur(0) saturate(1.12) }
      60%  { opacity:1; transform:perspective(1200px) translateY(10px) scale(.96) rotateX(2deg) rotateY(-1deg); filter:blur(0) saturate(1) }
      100% { opacity:1; transform:perspective(1200px) translateY(0) scale(1) rotateX(0) rotateY(0); filter:blur(0) saturate(1) }
    }
    @keyframes progress-fill { 0%{width:0%} 100%{width:100%} }
    @keyframes pulse-ring {
      0%  {transform:translate(-50%,-50%) scale(.95);opacity:.55}
      50% {transform:translate(-50%,-50%) scale(1.06);opacity:.2}
      100%{transform:translate(-50%,-50%) scale(.95);opacity:.55}
    }
    @keyframes skip-fade { 0%{opacity:0} 100%{opacity:1} }
    @keyframes logo-pulse {
      0%,100%{opacity:.88;transform:scale(1)}
      50%    {opacity:1;  transform:scale(1.016)}
    }
    @keyframes wave-idle {
      0%,100%{transform:translateX(0px)   translateY(0px)}
      33%    {transform:translateX(-5px)  translateY(-1px)}
      66%    {transform:translateX(5px)   translateY(1px)}
    }
    @keyframes wave-hover {
      0%,100%{transform:translateX(0px)   translateY(0px)}
      25%    {transform:translateX(-13px) translateY(-2px)}
      75%    {transform:translateX(13px)  translateY(2px)}
    }
    @keyframes ring-spin {
      from{transform:rotate(0deg)}
      to  {transform:rotate(360deg)}
    }

    input::placeholder { color:${muted}; }
    ::-webkit-scrollbar           { width:3px; }
    ::-webkit-scrollbar-track     { background:transparent; }
    ::-webkit-scrollbar-thumb     { background:${pink}40; border-radius:3px; }
  `}</style>
);

export default GlobalStyle;
