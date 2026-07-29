import { Introduction } from './Introduction';
import { TheoryFramework } from './TheoryFramework';
import { CaseStudy } from './CaseStudy';
import { HciSupport } from './HciSupport';
import { References } from './References';

export function Documentation() {
  return (
    <div className="docs-view">
      <div className="docs-hero">
        <div className="docs-brand sans">Documentación académica</div>
        <h1>Sustento científico del proyecto.</h1>
        <p>
          Actividad de Diseño e Ingeniería de Software · Aplicación de Estándares de
          Interacción y Mitigación de la Fricción Cognitiva. Todo el marco teórico,
          justificación HCI y referencias que sustentan la aplicación que usted está
          usando.
        </p>
        <dl className="hero-meta">
          <div><dt>Ámbito</dt><dd>Sistemas descentralizados</dd></div>
          <div><dt>Caso</dt><dd>Identidad Soberana (DID)</dd></div>
          <div><dt>Marco</dt><dd>Sweller · ISO 9241-210 · WCAG 2.1</dd></div>
          <div><dt>Fecha</dt><dd className="mono">21 · JUL · 2026</dd></div>
        </dl>
      </div>

      <nav className="docs-toc sans" aria-label="Índice de la documentación">
        <a href="#intro">Introducción</a>
        <a href="#marco">Marco teórico</a>
        <a href="#caso">Caso de estudio</a>
        <a href="#sustento">Sustento HCI</a>
        <a href="#refs">Referencias</a>
      </nav>

      <Introduction />
      <TheoryFramework />
      <CaseStudy />
      <HciSupport />
      <References />
    </div>
  );
}
