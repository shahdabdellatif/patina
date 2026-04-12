import { Clock, ArrowRight, TrendingUp, GraduationCap, Trophy, BookOpen } from 'lucide-react';
import Logo from '../components/Logo';
import { cream, pink, pinkLight, pinkDark, yellow, yellowDark, dark, medium, muted, white } from '../tokens';

const LandingScreen = ({ onStart }: { onStart: () => void }) => (
  <div style={{ background:cream, minHeight:'100vh', position:'relative', overflow:'hidden', display:'flex', flexDirection:'column' }}>
    <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
      <svg width='100%' height='100%' style={{ position:'absolute', opacity:0.16 }}>
        <defs>
          <pattern id='dots' x='0' y='0' width='30' height='30' patternUnits='userSpaceOnUse'>
            <circle cx='15' cy='15' r='1.5' fill={pink} />
          </pattern>
        </defs>
        <rect width='100%' height='100%' fill='url(#dots)' />
      </svg>
      <div style={{ position:'absolute', top:-100, right:-100, width:380, height:380,
        background:pinkLight, borderRadius:'50%', filter:'blur(70px)', opacity:0.7 }} />
      <div style={{ position:'absolute', bottom:-80, left:-80, width:340, height:340,
        background:yellow, borderRadius:'50%', filter:'blur(65px)', opacity:0.55 }} />
      <div style={{ position:'absolute', top:'45%', left:-60, width:220, height:220,
        background:pink, borderRadius:'50%', filter:'blur(55px)', opacity:0.18 }} />
    </div>

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center text-center px-6 gap-6">
      <div className="text-5xl">⏰</div>
      <h1 className="text-4xl font-extrabold text-gold text-glow-gold">PATINA</h1>
      <p className="text-warm-muted text-sm">A Financial Time-Travel Adventure</p>
      <button
        onClick={() => navigate('/era-intro')}
        className="bg-gold text-void font-bold px-8 py-3 rounded-xl mt-4 hover:bg-gold-dark active:scale-95 transition-all"
      >
        Begin Journey
    <nav style={{ padding:'22px 48px', display:'flex', alignItems:'center',
      justifyContent:'space-between', position:'relative', zIndex:2 }}>
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:36, height:36, background:pink, borderRadius:10,
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 4px 14px ' + pink + '60' }}>
          <Clock size={18} color={white} strokeWidth={2.5} />
        </div>
        <span style={{ fontFamily:"'Fredoka One', cursive", fontWeight:400, fontSize:18,
          color:dark, letterSpacing:2, textTransform:'uppercase' }}>patina</span>
      </div>
      <div style={{ display:'flex', gap:6 }}>
        {['Finance','History','Strategy'].map(t => (
          <span key={t} style={{ fontSize:11, color:medium, letterSpacing:1.5, textTransform:'uppercase',
            background:pink + '12', border:'1px solid ' + pink + '25',
            padding:'5px 12px', borderRadius:20, fontWeight:500 }}>{t}</span>
        ))}
      </div>
    </nav>

    <main style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', padding:'10px 40px 50px',
      position:'relative', zIndex:2, textAlign:'center' }}>

      <div style={{ position:'relative', marginBottom:24 }}>
        <div style={{ position:'absolute', top:-20, left:-20, right:-20, bottom:-20,
          borderRadius:'50%', border:'2px solid ' + pink + '22', animation:'spin 24s linear infinite' }} />
        <div style={{ position:'absolute', top:-8, left:-8, right:-8, bottom:-8,
          borderRadius:'50%', border:'1.5px dashed ' + yellow + '60', animation:'counter-spin 18s linear infinite' }} />
        <div style={{ animation:'float 4.5s ease-in-out infinite' }}>
          <Logo size={210} />
        </div>
      </div>

      <p style={{ fontSize:11, letterSpacing:4.5, color:medium, textTransform:'uppercase',
        marginBottom:18, fontWeight:600 }}>
        A Financial Time-Travel Adventure
      </p>
      <p style={{ fontSize:18, color:medium, fontStyle:'italic', marginBottom:8, lineHeight:1.5 }}>
        "Master money across history."
      </p>
      <p style={{ fontSize:14, color:muted, lineHeight:1.75, marginBottom:44, maxWidth:380 }}>
        Travel to pivotal moments in US history.<br />
        Make smart financial decisions. Shape your fate.
      </p>

      <button onClick={onStart} style={{
        background:'linear-gradient(135deg, ' + pink + ' 0%, ' + pinkDark + ' 100%)',
        color:white, border:'none', padding:'17px 48px', borderRadius:50,
        fontSize:15, fontWeight:800, letterSpacing:2.5, textTransform:'uppercase',
        cursor:'pointer', display:'flex', alignItems:'center', gap:12,
        boxShadow:'0 8px 30px ' + pink + '55, 0 2px 8px ' + pink + '30',
        marginBottom:46, transition:'all 0.25s',
      }}>
        Begin Journey <ArrowRight size={18} strokeWidth={2.5} />
      </button>

      <div style={{ display:'flex', gap:14, flexWrap:'wrap', justifyContent:'center' }}>
        {[
          { label:'Gold Rush 1849',  dot:yellow, border:yellowDark },
          { label:'Depression 1929', dot:pink,   border:pinkDark  },
        ].map(({ label, dot, border }) => (
          <div key={label} style={{ background:white, border:'1.5px solid ' + pink + '35',
            borderRadius:50, padding:'9px 22px',
            display:'flex', alignItems:'center', gap:9, boxShadow:'0 4px 18px ' + pink + '15' }}>
            <div style={{ width:9, height:9, borderRadius:'50%',
              background:dot, border:'2px solid ' + border, boxShadow:'0 0 8px ' + dot + '80' }} />
            <span style={{ fontSize:12, fontWeight:700, color:dark, letterSpacing:0.5 }}>{label}</span>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', gap:32, marginTop:56, flexWrap:'wrap', justifyContent:'center' }}>
        {[
          { icon:<BookOpen size={18} color={pink} />,      label:'Real History'   },
          { icon:<TrendingUp size={18} color={pink} />,    label:'Finance Skills' },
          { icon:<GraduationCap size={18} color={pink} />, label:'AI Mentor'      },
          { icon:<Trophy size={18} color={pink} />,        label:'Earn Rewards'   },
        ].map(({ icon, label }) => (
          <div key={label} style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{ width:34, height:34, borderRadius:10,
              background:pink + '12', border:'1px solid ' + pink + '25',
              display:'flex', alignItems:'center', justifyContent:'center' }}>{icon}</div>
            <span style={{ fontSize:12, color:medium, fontWeight:600 }}>{label}</span>
          </div>
        ))}
      </div>
    </main>
  </div>
);

export default LandingScreen;
