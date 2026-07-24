import { useState, useEffect, FormEvent } from 'react';

type Answer = { claridad: number; complejidad: number; confianza: number; comentario: string; rol: string };
type Stored = Answer & { id: string; at: number };

const STORAGE_KEY = 'hci-did-feedback-v1';

function loadResponses(): Stored[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveResponses(all: Stored[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function FeedbackForm() {
  const [claridad, setClaridad] = useState<number | null>(null);
  const [complejidad, setComplejidad] = useState<number | null>(null);
  const [confianza, setConfianza] = useState<number | null>(null);
  const [comentario, setComentario] = useState('');
  const [rol, setRol] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [responses, setResponses] = useState<Stored[]>([]);

  useEffect(() => {
    setResponses(loadResponses());
  }, []);

  const valid = claridad !== null && complejidad !== null && confianza !== null && rol.trim().length > 0;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!valid) return;
    const entry: Stored = {
      id: crypto.randomUUID(),
      at: Date.now(),
      claridad: claridad!,
      complejidad: complejidad!,
      confianza: confianza!,
      comentario: comentario.trim(),
      rol: rol.trim(),
    };
    const all = [...responses, entry];
    saveResponses(all);
    setResponses(all);
    setSubmitted(true);
    setClaridad(null);
    setComplejidad(null);
    setConfianza(null);
    setComentario('');
    setRol('');
  }

  const avg = (key: 'claridad' | 'complejidad' | 'confianza') => {
    if (responses.length === 0) return 0;
    return responses.reduce((s, r) => s + r[key], 0) / responses.length;
  };

  return (
    <section id="validacion">
      <div className="wrap">
        <div className="num-eyebrow sans">
          <span className="n">05</span> · Validación con usuarios · ISO 9241-210 fase 4
        </div>
        <h2>
          Su opinión <em>valida el diseño</em>.
        </h2>
        <p className="lede">
          La norma ISO 9241-210 exige evaluación con usuarios reales. Este micro-formulario
          recoge tres indicadores clave sobre la propuesta: percepción de <strong>claridad</strong>,
          <strong> complejidad percibida</strong> y <strong>confianza</strong>. Sus datos se
          almacenan localmente en su navegador y contribuyen al análisis agregado que verá
          debajo.
        </p>

        <form className="feedback-card" onSubmit={handleSubmit} noValidate>
          <div className="fb-eyebrow">Encuesta · 3 escalas + comentario</div>
          <h3>¿Qué le pareció la propuesta?</h3>
          <p className="fb-lede">
            Sus respuestas nunca salen de este navegador. Escala Likert de 1 (muy bajo) a
            5 (muy alto).
          </p>

          <div className="fb-field">
            <label htmlFor="rol">Su rol o perfil</label>
            <select id="rol" className="fb-select" value={rol} onChange={(e) => setRol(e.target.value)} required>
              <option value="">— Seleccione —</option>
              <option value="estudiante">Estudiante</option>
              <option value="docente">Docente / evaluador</option>
              <option value="disenador">Diseñador UX/UI</option>
              <option value="desarrollador">Desarrollador</option>
              <option value="usuario">Usuario final (no técnico)</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <ScaleField
            label="Claridad de las explicaciones y del vocabulario"
            value={claridad}
            onChange={setClaridad}
            leftLabel="Muy confuso"
            rightLabel="Cristalino"
          />
          <ScaleField
            label="¿Cuánta complejidad técnica logró percibir?"
            value={complejidad}
            onChange={setComplejidad}
            leftLabel="Ninguna"
            rightLabel="Excesiva"
          />
          <ScaleField
            label="Confianza que le inspira una app así para manejar sus datos"
            value={confianza}
            onChange={setConfianza}
            leftLabel="Ninguna"
            rightLabel="Total"
          />

          <div className="fb-field">
            <label htmlFor="comentario">Comentario abierto (opcional)</label>
            <textarea
              id="comentario"
              className="fb-textarea"
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="¿Qué cambiaría? ¿Qué le sobró o le faltó? ¿Qué palabra no entendió?"
              maxLength={600}
            />
          </div>

          <button type="submit" className="fb-submit" disabled={!valid}>
            Enviar mi respuesta
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <p className="fb-note">
            Datos guardados sólo en su navegador (localStorage). No hay servidor ni cookies.
          </p>

          {submitted && (
            <div className="fb-success">
              <strong>Gracias por su participación.</strong> Su respuesta ha sido registrada
              y ya aparece en los resultados agregados de abajo.
            </div>
          )}
        </form>

        {responses.length > 0 && (
          <div className="fb-stats">
            <div className="fb-stats-head">
              <h4>Resultados agregados (este navegador)</h4>
              <span className="fb-stats-count">n = {responses.length}</span>
            </div>
            <StatBar label="Claridad" value={avg('claridad')} />
            <StatBar label="Complejidad percibida" value={avg('complejidad')} />
            <StatBar label="Confianza" value={avg('confianza')} />
          </div>
        )}
      </div>
    </section>
  );
}

function ScaleField(props: {
  label: string;
  value: number | null;
  onChange: (v: number) => void;
  leftLabel: string;
  rightLabel: string;
}) {
  return (
    <div className="fb-field">
      <label>{props.label}</label>
      <div className="fb-scale" role="radiogroup" aria-label={props.label}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            role="radio"
            aria-checked={props.value === n}
            className={props.value === n ? 'fb-scale-item active' : 'fb-scale-item'}
            onClick={() => props.onChange(n)}
          >
            <span className="n">{n}</span>
          </button>
        ))}
      </div>
      <div className="fb-scale-labels">
        <span>{props.leftLabel}</span>
        <span>{props.rightLabel}</span>
      </div>
    </div>
  );
}

function StatBar({ label, value }: { label: string; value: number }) {
  const pct = (value / 5) * 100;
  return (
    <div className="fb-stats-row">
      <span>{label}</span>
      <div className="track">
        <div className="fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="val">{value.toFixed(2)} / 5.00</span>
    </div>
  );
}
