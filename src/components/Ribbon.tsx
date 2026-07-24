import { useState } from 'react';
import type { PageId } from '../App';

type Item = { id: PageId; label: string };
const ITEMS: Item[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'marco', label: 'Marco' },
  { id: 'caso', label: 'Caso' },
  { id: 'sustento', label: 'Sustento' },
  { id: 'validacion', label: 'Validación' },
  { id: 'refs', label: 'Referencias' },
];

export function Ribbon({ current, onNavigate }: { current: PageId; onNavigate: (p: PageId) => void }) {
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
      <span className="r-tag">Actividad HCI · Web3 · 2026</span>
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
      <button className="theme-btn" onClick={toggleTheme} aria-label="Cambiar tema">
        {themeLabel}
      </button>
    </div>
  );
}
