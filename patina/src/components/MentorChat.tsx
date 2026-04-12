import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, GraduationCap, Send } from 'lucide-react';
import { cream, pink, pinkDark, yellow, yellowDark, dark, medium, white, goodGreen } from '../tokens';
import { askMentor } from '../services/gemini';

type Message = { from: 'mentor' | 'user'; text: string }

const MentorScreen = ({ onBack }: { onBack: () => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    { from:'mentor', text:'Ah, young traveler! Welcome to 1849 California. The Gold Rush has turned ordinary goods into luxury items. What question weighs on your mind?' },
  ]);
  const [input, setInput]       = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isTyping) return;

    setMessages(prev => [...prev, { from:'user', text }]);
    setInput('');
    setIsTyping(true);

    const reply = await askMentor(text, 'goldRush', 'Current Task');

    setIsTyping(false);
    setMessages(prev => [...prev, { from:'mentor', text: reply }]);
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:cream }}>

      <div style={{ padding:'44px 18px 14px', borderBottom:'1px solid ' + pink + '20',
        display:'flex', alignItems:'center', gap:12, flexShrink:0, background:white }}>
        <button onClick={onBack} style={{
          background:pink + '12', border:'1.5px solid ' + pink + '30', color:medium,
          width:34, height:34, borderRadius:10,
          display:'flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer', transition:'all 0.2s', flexShrink:0,
        }}>
          <ChevronLeft size={18} />
        </button>
        <div style={{ width:44, height:44, background:'linear-gradient(135deg,' + pink + ',' + pinkDark + ')',
          borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 0 16px ' + pink + '55', flexShrink:0 }}>
          <GraduationCap size={21} color={white} />
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:14, fontWeight:700, color:dark }}>Professor Chronos</div>
          <div style={{ fontSize:11, color:goodGreen, display:'flex', alignItems:'center', gap:4, marginTop:1 }}>
            <div style={{ width:6, height:6, background:goodGreen, borderRadius:'50%', animation:'blink 1.6s infinite' }} />
            Time-Travel Advisor
          </div>
        </div>
        <div style={{ background:yellow + '60', border:'1.5px solid ' + yellowDark + '40',
          color:dark, padding:'4px 11px', borderRadius:10, fontSize:10, fontWeight:700, letterSpacing:1 }}>
          Gemini
        </div>
      </div>

      <div style={{ flex:1, padding:'18px 18px 8px', overflowY:'auto',
        display:'flex', flexDirection:'column', gap:14 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            maxWidth:'88%', padding:'12px 16px',
            borderRadius: msg.from==='mentor' ? '18px 18px 18px 5px' : '18px 18px 5px 18px',
            alignSelf: msg.from==='mentor' ? 'flex-start' : 'flex-end',
            background: msg.from==='mentor' ? white : yellow + '55',
            border: '1.5px solid ' + (msg.from==='mentor' ? pink + '25' : yellowDark + '30'),
            boxShadow: msg.from==='mentor' ? '0 4px 14px ' + pink + '10' : 'none',
          }}>
            {msg.from==='mentor' && (
              <div style={{ fontSize:9, color:pink, fontWeight:800, letterSpacing:1.5, marginBottom:5 }}>
                PROF. CHRONOS
              </div>
            )}
            <div style={{ fontSize:13, color:msg.from==='mentor'?medium:dark, lineHeight:1.65 }}>
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={{ background:white, border:'1.5px solid ' + pink + '25',
            borderRadius:'18px 18px 18px 5px', padding:'14px 18px',
            display:'flex', gap:5, alignItems:'center', width:'fit-content',
            boxShadow:'0 4px 14px ' + pink + '10' }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width:7, height:7, background:pink, borderRadius:'50%',
                animation:'tdot 1.3s ease-in-out infinite', animationDelay:i*0.15 + 's' }} />
            ))}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div style={{ padding:'12px 18px 24px', borderTop:'1px solid ' + pink + '18',
        display:'flex', gap:10, alignItems:'center', flexShrink:0, background:white }}>
        <input
          style={{ flex:1, background:pink + '08', border:'1.5px solid ' + pink + '28',
            borderRadius:25, padding:'10px 16px', color:dark, fontSize:13, outline:'none' }}
          type='text'
          placeholder='Ask Professor Chronos...'
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
          disabled={isTyping}
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isTyping}
          style={{ width:40, height:40, background:'linear-gradient(135deg,' + pink + ',' + pinkDark + ')',
            border:'none', borderRadius:'50%', color:white,
            display:'flex', alignItems:'center', justifyContent:'center',
            cursor:'pointer', flexShrink:0, boxShadow:'0 4px 14px ' + pink + '55',
            transition:'all 0.2s', opacity: (!input.trim() || isTyping) ? 0.5 : 1 }}>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};

export default MentorScreen;