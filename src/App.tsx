import { useState, useEffect } from 'react';
import { Ribbon } from './components/Ribbon';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { TheoryFramework } from './components/TheoryFramework';
import { CaseStudy } from './components/CaseStudy';
import { HciSupport } from './components/HciSupport';
import { FeedbackForm } from './components/FeedbackForm';
import { References } from './components/References';
import { Footer } from './components/Footer';

export type PageId = 'inicio' | 'marco' | 'caso' | 'sustento' | 'validacion' | 'refs';

const VALID_PAGES: PageId[] = ['inicio', 'marco', 'caso', 'sustento', 'validacion', 'refs'];

function readHashPage(): PageId {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'inicio';
}

export default function App() {
  const [page, setPage] = useState<PageId>(readHashPage);

  useEffect(() => {
    const onHashChange = () => setPage(readHashPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  return (
    <>
      <Ribbon current={page} onNavigate={setPage} />
      <main className="page-fade" key={page}>
        {page === 'inicio' && (
          <>
            <Hero onStart={() => setPage('marco')} />
            <Introduction />
          </>
        )}
        {page === 'marco' && <TheoryFramework />}
        {page === 'caso' && <CaseStudy />}
        {page === 'sustento' && <HciSupport />}
        {page === 'validacion' && <FeedbackForm />}
        {page === 'refs' && <References />}
        <PageFooterNav current={page} onNavigate={setPage} />
      </main>
      <Footer />
    </>
  );
}

function PageFooterNav({ current, onNavigate }: { current: PageId; onNavigate: (p: PageId) => void }) {
  const order: PageId[] = ['inicio', 'marco', 'caso', 'sustento', 'validacion', 'refs'];
  const labels: Record<PageId, string> = {
    inicio: 'Inicio',
    marco: 'Marco teórico',
    caso: 'Caso de estudio',
    sustento: 'Sustento HCI',
    validacion: 'Validación',
    refs: 'Referencias',
  };
  const idx = order.indexOf(current);
  const prev = idx > 0 ? order[idx - 1] : null;
  const next = idx < order.length - 1 ? order[idx + 1] : null;

  return (
    <nav className="page-footnav wrap" aria-label="Navegación entre secciones">
      <button
        className="pfn-btn"
        onClick={() => prev && onNavigate(prev)}
        disabled={!prev}
        aria-label={prev ? `Ir a ${labels[prev]}` : 'No hay sección anterior'}
      >
        <span className="pfn-dir">← Anterior</span>
        <span className="pfn-name">{prev ? labels[prev] : '—'}</span>
      </button>
      <button
        className="pfn-btn pfn-next"
        onClick={() => next && onNavigate(next)}
        disabled={!next}
        aria-label={next ? `Ir a ${labels[next]}` : 'No hay sección siguiente'}
      >
        <span className="pfn-dir">Siguiente →</span>
        <span className="pfn-name">{next ? labels[next] : '—'}</span>
      </button>
    </nav>
  );
}
