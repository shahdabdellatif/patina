import { useState } from 'react';
import GlobalStyle from './GlobalStyle';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import SplashScreen from './screens/SplashScreen';
import LandingScreen from './screens/LandingScreen';
import EraIntroScreen from './screens/EraIntroScreen';
import TaskScreen from './screens/TaskScreen';
import MentorScreen from './screens/MentorScreen';
import ResultScreen from './screens/ResultScreen';
import ReportCardScreen from './screens/ReportCardScreen';
import GameOverScreen from './screens/GameOverScreen';
import patinaLogo from './assets/Patina_finalll.svg';
import { cream, pinkLight, yellow, pink, medium } from './tokens';

const SCREENS = ['landing','era','task','mentor','result','report','gameover'];
const LABELS  = ['Start','Era Intro','Task','Mentor','Result','Report','Game Over'];

export default function App() {
  const [screen, setScreen] = useState('login');
  const isLanding = screen === 'landing';
  const isAuth = screen === 'login' || screen === 'signup';
  const isSplash = screen === 'splash';

  const handleLogin = () => setScreen('splash');
  const handleSignUp = () => setScreen('splash');
  const handleSplashDone = () => {
    setScreen('landing');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'login':    return <LoginScreen    onLogin={handleLogin} onSignUp={() => setScreen('signup')} />;
      case 'signup':   return <SignUpScreen   onSignUp={handleSignUp} onLogin={() => setScreen('login')} />;
      case 'splash':   return <SplashScreen   onDone={handleSplashDone} />;
      case 'landing':  return <LandingScreen  onStart={() => setScreen('era')} />;
      case 'era':      return <EraIntroScreen onStart={() => setScreen('task')} />;
      case 'task':     return <TaskScreen     onMentor={() => setScreen('mentor')} onResult={() => setScreen('result')} />;
      case 'mentor':   return <MentorScreen   onBack={() => setScreen('task')} />;
      case 'result':   return <ResultScreen   onNext={() => setScreen('report')} />;
      case 'report':   return <ReportCardScreen onNext={() => setScreen('era')} onReplay={() => setScreen('landing')} />;
      case 'gameover': return <GameOverScreen />;
      default:         return null;
    }
  };

  if (isAuth) {
    return (
      <>
        <GlobalStyle />
        {renderScreen()}
      </>
    );
  }

  if (isSplash) {
    return (
      <>
        <GlobalStyle />
        {renderScreen()}
      </>
    );
  }

  return (
    <>
      <GlobalStyle />
      <div style={{
        background: isLanding
          ? cream
          : 'linear-gradient(140deg, ' + cream + ' 0%, ' + pinkLight + ' 60%, ' + yellow + ' 100%)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: isLanding ? 'stretch' : 'center',
        justifyContent: isLanding ? 'flex-start' : 'center',
        padding: isLanding ? 0 : '24px 16px 40px',
        gap: isLanding ? 0 : 20,
      }}>
        <div style={{
          position: 'fixed',
          top: 16,
          left: 20,
          zIndex: 20,
          pointerEvents: 'none',
        }}>
          <img
            src={patinaLogo}
            alt="Patina logo"
            style={{ width: isLanding ? 96 : 80, height: isLanding ? 96 : 80, objectFit: 'contain' }}
          />
        </div>
        {!isLanding && (
          <div style={{ display:'flex', gap:6, flexWrap:'wrap', justifyContent:'center' }}>
            {SCREENS.map((id, i) => (
              <button
                key={id}
                onClick={() => setScreen(id)}
                style={{
                  background: screen===id ? pink + '18' : 'transparent',
                  border: '1px solid ' + (screen===id ? pink : pink + '30'),
                  color: screen===id ? pink : medium,
                  padding: '6px 14px', borderRadius: 20,
                  fontSize: 11, cursor: 'pointer', letterSpacing: 1,
                  fontWeight: screen===id ? 700 : 400, transition: 'all 0.2s',
                }}
              >
                {LABELS[i]}
              </button>
            ))}
          </div>
        )}
        <div style={{
          width: isLanding ? '100%' : 'min(100%, 430px)',
          minHeight: isLanding ? '100vh' : 'calc(100vh - 120px)',
          borderRadius: isLanding ? 0 : 32,
          overflow: 'hidden',
          boxShadow: isLanding ? 'none' : '0 18px 60px ' + pink + '20',
          background: isLanding ? 'transparent' : cream,
        }}>
          {renderScreen()}
        </div>
      </div>
    </>
  );
}
