import { useState } from 'react';
import type { PageId } from '../App';

type Item = { id: PageId; label: string };
const ITEMS: Item[] = [
  { id: 'panel', label: 'Panel' },
  { id: 'permisos', label: 'Permisos' },
  { id: 'guardianes', label: 'Guardianes' },
  { id: 'actividad', label: 'Actividad' },
  { id: 'validacion', label: 'Validación' },
  { id: 'docs', label: 'Documentación' },
];

export function Ribbon({
  current, onNavigate, onLogout,
}: {
  current: PageId;
  onNavigate: (p: PageId) => void;
  onLogout: () => void;
}) {
  const [themeLabel, setThemeLabel] = useState('Oscuro');

  const toggleTheme = () => {
    const root = document.documentElement;
    const cur = root.getAttribute('data-theme');
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    const next = cur === 'dark' ? 'light' : cur === 'light' ? 'dark' : dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    setThemeLabel(next === 'dark' ? 'Claro' : 'Oscuro');
  };

  return (
    <div className="ribbon">
      <div className="ribbon-brand">
        <div className="rb-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s-8-4-8-12V5l8-3 8 3v5c0 8-8 12-8 12z" />
          </svg>
        </div>
        <div className="rb-text">
          <span className="rb-eyebrow">DID · Soberano</span>
          <span className="rb-name">Identidad</span>
        </div>
      </div>

      <nav className="r-nav" aria-label="Menú principal">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            className={current === item.id ? 'r-nav-btn active' : 'r-nav-btn'}
            onClick={() => onNavigate(item.id)}
            aria-current={current === item.id ? 'page' : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="ribbon-actions">
        <button className="theme-btn" onClick={toggleTheme} aria-label="Cambiar tema">
          {themeLabel}
        </button>
        <button className="logout-btn" onClick={onLogout} aria-label="Cerrar sesión" title="Cerrar sesión">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          Salir
        </button>
      </div>
    </div>
  );
}
