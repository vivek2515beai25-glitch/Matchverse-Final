import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { store } from './store/store.js';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import './styles/global.css';

function HeartbeatIntro() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div className="boot-screen" role="status" aria-label="Loading MatchVerse">
      <div className="boot-glow boot-glow-one" />
      <div className="boot-glow boot-glow-two" />
      <div className="boot-content">
        <div className="boot-heart" aria-hidden="true">♥</div>
        <div className="boot-wordmark">MatchVerse</div>
        <p>Making room for meaningful connections</p>
        <div className="boot-progress"><span /></div>
      </div>
    </div>
  );
}

function RootApp() {
  return <>
    <Provider store={store}>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider><LanguageProvider><App /></LanguageProvider></ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </Provider>
    <HeartbeatIntro />
  </>;
}

createRoot(document.getElementById('root')).render(
  <StrictMode><RootApp /></StrictMode>
);
