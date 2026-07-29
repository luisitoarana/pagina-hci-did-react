import { useState, useEffect } from 'react';
import { Ribbon } from './components/Ribbon';
import { LoginScreen } from './components/LoginScreen';
import { Panel, Permisos, Guardianes, Actividad } from './components/AppScreens';
import { FeedbackForm } from './components/FeedbackForm';
import { Documentation } from './components/Documentation';
import { Footer } from './components/Footer';

export type PageId = 'panel' | 'permisos' | 'guardianes' | 'actividad' | 'validacion' | 'docs';

const VALID_PAGES: PageId[] = ['panel', 'permisos', 'guardianes', 'actividad', 'validacion', 'docs'];

function readHashPage(): PageId {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'panel';
}

const SESSION_KEY = 'did-session-v1';

export default function App() {
  const [loggedIn, setLoggedIn] = useState<boolean>(() => localStorage.getItem(SESSION_KEY) === '1');
  const [page, setPage] = useState<PageId>(readHashPage);

  useEffect(() => {
    const onHashChange = () => setPage(readHashPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!loggedIn) return;
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page, loggedIn]);

  function handleLogin() {
    localStorage.setItem(SESSION_KEY, '1');
    setLoggedIn(true);
    setPage('panel');
  }

  function handleLogout() {
    localStorage.removeItem(SESSION_KEY);
    setLoggedIn(false);
    window.location.hash = '';
  }

  if (!loggedIn) {
    return <LoginScreen onEnter={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Ribbon current={page} onNavigate={setPage} onLogout={handleLogout} />
      <main className="app-main page-fade" key={page}>
        {page === 'panel' && <Panel onGoTo={(p) => setPage(p as PageId)} />}
        {page === 'permisos' && <Permisos />}
        {page === 'guardianes' && <Guardianes />}
        {page === 'actividad' && <Actividad />}
        {page === 'validacion' && <FeedbackForm />}
        {page === 'docs' && <Documentation />}
      </main>
      <Footer />
    </div>
  );
}
