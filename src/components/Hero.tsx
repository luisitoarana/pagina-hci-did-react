export function Hero({ onStart }: { onStart?: () => void }) {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="kicker sans">Actividad Académica · Diseño e Ingeniería de Software</div>
        <h1>
          Aplicación de Estándares de Interacción y <em>Mitigación de la Fricción Cognitiva</em>.
        </h1>
        <p className="sub">
          Cómo abstraer la complejidad intrínseca de los sistemas Web3 mediante el diseño
          centrado en el usuario (ISO 9241-210) y la reducción sistemática de la carga
          cognitiva de Sweller (1988).
        </p>
        <dl className="hero-meta">
          <div>
            <dt>Ámbito</dt>
            <dd>Sistemas descentralizados</dd>
          </div>
          <div>
            <dt>Caso de estudio</dt>
            <dd>Identidad Soberana (DID)</dd>
          </div>
          <div>
            <dt>Marco</dt>
            <dd>Sweller · ISO 9241-210 · WCAG 2.1</dd>
          </div>
          <div>
            <dt>Fecha</dt>
            <dd className="mono">21 · JUL · 2026</dd>
          </div>
        </dl>

        {onStart && (
          <div className="hero-cta">
            <button className="hero-btn" onClick={onStart}>
              Comenzar recorrido
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <p className="hero-cta-note sans">
              6 secciones · duración estimada 8 minutos
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
