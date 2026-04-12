import { useState } from 'react';
import { ArrowRight, Clock, Eye, EyeOff } from 'lucide-react';
import type { User } from 'firebase/auth';
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { cream, pink, pinkLight, pinkDark, yellow, dark, medium, muted, white } from '../tokens';

const SignUpScreen = ({ onSignUp, onLogin }: { onSignUp: () => void; onLogin: () => void }) => {
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSignUp = async () => {
    if (!name || !email || !password) { setError('Please fill in all fields'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    setError('');
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name });
      onSignUp();
    } catch (e: any) {
      if (e.code === 'auth/email-already-in-use') {
        setError('An account with this email already exists');
      } else {
        setError('Sign up failed. Please try again.');
      }
    }
    setLoading(false);
  };

  const handleGoogleSignUp = async () => {
    setLoading(true);
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      onSignUp();
    } catch (e: any) {
      setError('Google sign-in failed. Try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ background:cream, minHeight:'100vh', position:'relative', overflow:'hidden',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px' }}>

      <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
        <div style={{ position:'absolute', top:-120, right:-120, width:400, height:400,
          background:pinkLight, borderRadius:'50%', filter:'blur(80px)', opacity:0.65 }} />
        <div style={{ position:'absolute', bottom:-100, left:-100, width:360, height:360,
          background:yellow, borderRadius:'50%', filter:'blur(75px)', opacity:0.5 }} />
      </div>

      <div style={{ position:'relative', zIndex:2, width:'100%', maxWidth:400 }}>

        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:32 }}>
          <div style={{ width:40, height:40, background:pink, borderRadius:12,
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 4px 14px ' + pink + '60' }}>
            <Clock size={20} color={white} strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily:"'Fredoka One', cursive", fontSize:22, color:dark,
            letterSpacing:2, textTransform:'uppercase' }}>patina</span>
        </div>

        <div style={{ background:white, borderRadius:24, padding:'32px 28px',
          boxShadow:'0 8px 40px ' + pink + '18', border:'1.5px solid ' + pink + '20' }}>

          <h2 style={{ fontSize:22, fontWeight:900, color:dark, marginBottom:6 }}>Create account</h2>
          <p style={{ fontSize:13, color:muted, marginBottom:28 }}>Start your financial time-travel adventure</p>

          {error && (
            <div style={{ background:'#fee2e2', border:'1px solid #fca5a5', borderRadius:10,
              padding:'10px 14px', marginBottom:16, fontSize:12, color:'#dc2626' }}>
              {error}
            </div>
          )}

          <button onClick={handleGoogleSignUp} disabled={loading} style={{
            width:'100%', padding:'12px 16px', borderRadius:14, marginBottom:16,
            border:'1.5px solid ' + pink + '30', background:white,
            display:'flex', alignItems:'center', justifyContent:'center', gap:10,
            cursor:'pointer', fontSize:13, fontWeight:600, color:dark, transition:'all 0.2s',
            boxShadow:'0 2px 8px ' + pink + '10', opacity:loading?0.7:1,
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
            <div style={{ flex:1, height:1, background:pink + '25' }} />
            <span style={{ fontSize:11, color:muted, letterSpacing:1 }}>OR</span>
            <div style={{ flex:1, height:1, background:pink + '25' }} />
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:medium, letterSpacing:1,
                textTransform:'uppercase', marginBottom:6, display:'block' }}>Full Name</label>
              <input type='text' value={name} onChange={e => setName(e.target.value)}
                placeholder='Your name'
                style={{ width:'100%', padding:'11px 14px', borderRadius:12,
                  border:'1.5px solid ' + pink + '30', background:cream,
                  fontSize:13, color:dark, outline:'none', boxSizing:'border-box' }} />
            </div>

            <div>
              <label style={{ fontSize:11, fontWeight:700, color:medium, letterSpacing:1,
                textTransform:'uppercase', marginBottom:6, display:'block' }}>Email</label>
              <input type='email' value={email} onChange={e => setEmail(e.target.value)}
                placeholder='you@example.com'
                style={{ width:'100%', padding:'11px 14px', borderRadius:12,
                  border:'1.5px solid ' + pink + '30', background:cream,
                  fontSize:13, color:dark, outline:'none', boxSizing:'border-box' }} />
            </div>

            <div>
              <label style={{ fontSize:11, fontWeight:700, color:medium, letterSpacing:1,
                textTransform:'uppercase', marginBottom:6, display:'block' }}>Password</label>
              <div style={{ position:'relative' }}>
                <input type={showPass ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)} placeholder='••••••••'
                  style={{ width:'100%', padding:'11px 42px 11px 14px', borderRadius:12,
                    border:'1.5px solid ' + pink + '30', background:cream,
                    fontSize:13, color:dark, outline:'none', boxSizing:'border-box' }} />
                <button onClick={() => setShowPass(!showPass)} style={{
                  position:'absolute', right:12, top:'50%', transform:'translateY(-50%)',
                  background:'none', border:'none', cursor:'pointer', color:muted, padding:0,
                  display:'flex', alignItems:'center' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button onClick={handleEmailSignUp} disabled={loading} style={{
              background:'linear-gradient(135deg, ' + pink + ', ' + pinkDark + ')',
              color:white, border:'none', padding:'13px 16px', borderRadius:14,
              fontSize:14, fontWeight:800, cursor:'pointer', letterSpacing:1,
              boxShadow:'0 6px 22px ' + pink + '45',
              display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              transition:'all 0.2s', width:'100%', opacity:loading?0.7:1,
            }}>
              {loading ? 'Creating account...' : 'Create Account'} <ArrowRight size={16} />
            </button>

            <p style={{ fontSize:11, color:muted, textAlign:'center', lineHeight:1.6 }}>
              By signing up you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>

        <p style={{ textAlign:'center', marginTop:24, fontSize:13, color:medium }}>
          Already have an account?{' '}
          <span onClick={onLogin} style={{ color:pink, fontWeight:800, cursor:'pointer' }}>
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUpScreen;
