import { useState } from 'react';

// ============================================================
// SHARED APP HEADER (greeting + DID)
// ============================================================
export function AppGreeting({ page }: { page: string }) {
  const titles: Record<string, { eyebrow: string; title: string; sub: string }> = {
    panel:      { eyebrow: 'Panel de identidad', title: 'Buenas tardes, María', sub: '2 solicitudes pendientes por revisar.' },
    permisos:   { eyebrow: 'Permisos de datos', title: 'Qué comparte, con quién.', sub: 'Encendido: acceso. Apagado: se corta al instante.' },
    guardianes: { eyebrow: 'Recuperación · Guardianes', title: 'Sus personas de confianza.', sub: 'Necesitan ponerse de acuerdo 2 entre 3 para ayudarle a recuperar acceso.' },
    actividad:  { eyebrow: 'Registro de actividad', title: 'Nada pasa sin que usted lo sepa.', sub: 'Cada acceso, autorización o rechazo queda escrito aquí.' },
  };
  const t = titles[page] || titles.panel;
  return (
    <div className="app-greet">
      <div className="app-greet-eyebrow sans">{t.eyebrow}</div>
      <h1 className="app-greet-title">{t.title}</h1>
      <p className="app-greet-sub">{t.sub}</p>
    </div>
  );
}

// ============================================================
// PANEL (Dashboard)
// ============================================================
export function Panel({ onGoTo }: { onGoTo: (page: string) => void }) {
  const [requests, setRequests] = useState([
    { id: 'r1', name: 'Hospital San Juan', desc: 'Solicita ver su tipo de sangre para consulta con Dra. Vega.', scope: 'Sólo lectura · una vez · expira en 24 horas', status: 'pending' as 'pending' | 'granted' | 'denied' },
    { id: 'r2', name: 'Universidad Central', desc: 'Pide su certificado de notas para inscripción a Maestría.', scope: 'Copia verificable · válida 7 días', status: 'pending' as 'pending' | 'granted' | 'denied' },
  ]);

  type ReqStatus = 'pending' | 'granted' | 'denied';
  function respond(id: string, decision: ReqStatus) {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: decision } : r)));
  }

  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="app-view">
      <AppGreeting page="panel" />

      {/* Identity card */}
      <div className="id-card-full">
        <div className="id-card-row">
          <div className="id-card-avatar">MG</div>
          <div className="id-card-info">
            <div className="id-card-eyebrow">Identidad verificada</div>
            <div className="id-card-name">María González Rojas</div>
            <div className="id-card-role">Estudiante · Paciente · Ciudadana</div>
            <span className="id-card-did">did:ethr:0x4A…7E2B</span>
          </div>
          <div className="id-card-seal">
            <span className="ics-lbl">VIGENTE</span>
            <span className="ics-check">✓</span>
          </div>
        </div>
        <div className="id-card-stats">
          <StatBlock label="Permisos activos" value="6" note="Sano" />
          <StatBlock label="Guardianes" value="3 / 3" note="Listo" />
          <StatBlock label="Acceso reciente" value="4" note="Revisar" warn />
          <StatBlock label="Antigüedad" value="2 años" />
        </div>
      </div>

      {/* Pending requests */}
      <div className="app-section-head">
        <h2 className="app-section-title">Solicitudes pendientes</h2>
        <span className="app-section-count">{pendingCount === 0 ? 'Sin pendientes' : `${pendingCount} por revisar`}</span>
      </div>

      {requests.length === 0 && <EmptyState msg="No hay solicitudes en este momento." />}
      <div className="req-list">
        {requests.map((r) => (
          <div key={r.id} className={`req-card req-${r.status}`}>
            <div className="req-info">
              <span className="req-name">{r.name}</span>
              <span className="req-desc">{r.desc}</span>
              <span className="req-scope">{r.scope}</span>
            </div>
            {r.status === 'pending' ? (
              <div className="req-actions">
                <button className="req-btn ghost" onClick={() => respond(r.id, 'denied')}>Rechazar</button>
                <button className="req-btn primary" onClick={() => respond(r.id, 'granted')}>Autorizar</button>
              </div>
            ) : (
              <div className={`req-result req-${r.status}`}>
                {r.status === 'granted' ? '✓ Autorizada' : '✕ Rechazada'}
                <button className="req-undo" onClick={() => respond(r.id, 'pending')}>deshacer</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick access */}
      <div className="app-section-head">
        <h2 className="app-section-title">Accesos rápidos</h2>
      </div>
      <div className="quick-grid">
        <QuickCard label="Ver todos los permisos" desc="6 aplicaciones con acceso" icon="lock" onClick={() => onGoTo('permisos')} />
        <QuickCard label="Mis guardianes" desc="3 de 3 activos" icon="people" onClick={() => onGoTo('guardianes')} />
        <QuickCard label="Actividad reciente" desc="5 eventos esta semana" icon="clock" onClick={() => onGoTo('actividad')} />
      </div>
    </div>
  );
}

// ============================================================
// PERMISOS
// ============================================================
type PermCat = 'salud' | 'academico' | 'identidad';
type Perm = { id: string; name: string; desc: string; scope: string; cat: PermCat; on: boolean };

export function Permisos() {
  const [perms, setPerms] = useState<Perm[]>([
    { id: 'p1', name: 'Hospital San Juan', desc: 'Historial clínico, recetas y alergias.', scope: 'Concedido el 3 mar 2026 · sin caducidad', cat: 'salud', on: true },
    { id: 'p2', name: 'Farmacia Vida', desc: 'Confirma que sus medicamentos son suyos.', scope: 'Concedido el 11 abr 2026 · caduca en 3 meses', cat: 'salud', on: true },
    { id: 'p3', name: 'Aseguradora Vitalis', desc: 'Nombre, edad y número de póliza.', scope: 'Concedido el 12 jul 2026 · caduca en 30 días', cat: 'salud', on: true },
    { id: 'p4', name: 'Universidad Central', desc: 'Registro académico y comprobante de estudios.', scope: 'Concedido el 2 feb 2024 · sin caducidad', cat: 'academico', on: true },
    { id: 'p5', name: 'Biblioteca UCE', desc: 'Carnet digital y préstamos.', scope: 'Concedido el 15 mar 2024 · sin caducidad', cat: 'academico', on: true },
    { id: 'p6', name: 'Registro Civil', desc: 'Confirma mayoría de edad sin decir su edad exacta.', scope: 'Concedido el 8 ene 2024 · sin caducidad', cat: 'identidad', on: true },
    { id: 'p7', name: 'App Bienestar S.A.', desc: 'Solicitó historial completo — nunca autorizada.', scope: 'Rechazada el 19 jul 2026', cat: 'salud', on: false },
  ]);

  function toggle(id: string) {
    setPerms((prev) => prev.map((p) => (p.id === id ? { ...p, on: !p.on } : p)));
  }

  const cats: { key: PermCat; label: string }[] = [
    { key: 'salud', label: 'Salud' },
    { key: 'academico', label: 'Académico' },
    { key: 'identidad', label: 'Identidad' },
  ];

  return (
    <div className="app-view">
      <AppGreeting page="permisos" />
      {cats.map(({ key, label }) => {
        const list = perms.filter((p) => p.cat === key);
        const active = list.filter((p) => p.on).length;
        return (
          <div key={key}>
            <div className={`cat-header cat-${key}`}>
              <span className="cat-tag">{label}</span>
              <div className="cat-line" />
              <span className="cat-count sans">{active} activos de {list.length}</span>
            </div>
            <div className="perm-list">
              {list.map((p) => (
                <div className="perm-row" key={p.id}>
                  <div className={`perm-icon cat-icon-${p.cat}`}>
                    {p.cat === 'salud' && '✚'}
                    {p.cat === 'academico' && '✎'}
                    {p.cat === 'identidad' && '⚡'}
                  </div>
                  <div className="perm-info">
                    <div className="perm-name">{p.name}</div>
                    <div className="perm-desc">{p.desc}</div>
                    <div className="perm-scope">{p.scope}</div>
                  </div>
                  <button
                    className={`perm-toggle ${p.on ? 'on' : 'off'}`}
                    onClick={() => toggle(p.id)}
                    aria-pressed={p.on}
                    aria-label={`${p.on ? 'Revocar' : 'Autorizar'} acceso a ${p.name}`}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// GUARDIANES
// ============================================================
type Guardian = { id: string; init: string; name: string; rel: string; status: 'active' | 'pending' };

export function Guardianes() {
  const [threshold, setThreshold] = useState(2);
  const [guardians] = useState<Guardian[]>([
    { id: 'g1', init: 'CM', name: 'Carmen Rojas', rel: 'Mi hija · Guayaquil', status: 'active' },
    { id: 'g2', init: 'JR', name: 'Dr. Javier Ruiz', rel: 'Médico de cabecera', status: 'active' },
    { id: 'g3', init: 'EL', name: 'Elena López', rel: 'Amiga cercana · Quito', status: 'pending' },
  ]);
  const [recoveryMode, setRecoveryMode] = useState(false);

  return (
    <div className="app-view">
      <AppGreeting page="guardianes" />

      <div className="guardian-summary">
        <div>
          <div className="app-section-count sans">GUARDIANES REGISTRADOS</div>
          <div className="guardian-count">
            {guardians.length} <span className="guardian-count-sub">de 3 recomendados</span>
          </div>
        </div>
        <div className="guardian-progress">
          {[1, 2, 3].map((i) => (
            <div key={i} className={i <= guardians.length ? 'gp-dot on' : 'gp-dot'} />
          ))}
        </div>
      </div>

      <div className="guardian-grid">
        {guardians.map((g) => (
          <div key={g.id} className="guardian-card">
            <div className={`g-init g-init-${g.status}`}>{g.init}</div>
            <div className="g-name">{g.name}</div>
            <div className="g-rel">{g.rel}</div>
            <span className={`g-status g-status-${g.status}`}>
              {g.status === 'active' ? 'ACTIVO' : 'ESPERANDO'}
            </span>
          </div>
        ))}
      </div>

      <div className="threshold-box">
        <div>
          Se requieren <strong>{threshold} firma{threshold !== 1 ? 's' : ''}</strong> de sus guardianes para recuperar el acceso.
        </div>
        <div className="threshold-chips">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              className={n === threshold ? 't-chip on' : 't-chip'}
              onClick={() => setThreshold(n)}
              aria-pressed={n === threshold}
            >{n}</button>
          ))}
        </div>
      </div>

      <div className="app-section-head">
        <h2 className="app-section-title">Simulación de recuperación</h2>
        <span className="app-section-count sans">Ejemplo interactivo</span>
      </div>
      <div className="recovery-demo">
        {!recoveryMode ? (
          <>
            <p>Suponga que perdió su teléfono. Sus guardianes le pueden devolver el acceso en dos pasos, sin que usted recuerde ninguna clave.</p>
            <button className="req-btn primary" onClick={() => setRecoveryMode(true)}>Iniciar simulación de recuperación</button>
          </>
        ) : (
          <div className="recovery-steps">
            <RecoveryStep n="1" title="Solicitud enviada" body={`Se avisó a sus ${guardians.length} guardianes.`} done />
            <RecoveryStep n="2" title="Firmas recibidas" body={`Carmen y el Dr. Ruiz confirmaron desde sus teléfonos (${threshold}/${guardians.length}).`} done />
            <RecoveryStep n="3" title="Período de gracia · 48 h" body="Usted puede cancelar la recuperación en cualquier momento." active />
            <RecoveryStep n="4" title="Acceso restaurado" body="Su identidad vuelve a estar en sus manos." />
            <button className="req-btn ghost" onClick={() => setRecoveryMode(false)} style={{ marginTop: 12 }}>Reiniciar simulación</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// ACTIVIDAD
// ============================================================
type LogEntry = { kind: 'grant' | 'deny' | 'guard' | 'access'; title: string; who: string; when: string };

export function Actividad() {
  const log: LogEntry[] = [
    { kind: 'grant',  title: 'Autorizó a Hospital San Juan ver su tipo de sangre.', who: 'Consulta médica · Dra. Laura Vega', when: 'HOY · 08:12' },
    { kind: 'access', title: 'Farmacia Vida verificó su receta de Losartán.', who: 'Sólo confirmó "válida", no vio detalles.', when: 'AYER · 17:04' },
    { kind: 'deny',   title: 'Rechazó solicitud de App Bienestar S.A.', who: 'Pedía acceso a su historial completo · nunca la había autorizado.', when: '19 JUL · 11:38' },
    { kind: 'guard',  title: 'Elena López aceptó ser su guardiana.', who: 'Confirmó su identidad desde su propio teléfono.', when: '18 JUL · 20:15' },
    { kind: 'grant',  title: 'Autorizó a Universidad Central ver su matrícula.', who: 'Inscripción a Maestría · válido por 7 días.', when: '15 JUL · 09:47' },
    { kind: 'access', title: 'Biblioteca UCE consultó su carnet.', who: 'Confirmó préstamo del libro "Historia del Ecuador".', when: '12 JUL · 14:22' },
  ];

  return (
    <div className="app-view">
      <AppGreeting page="actividad" />

      <div className="log-list">
        {log.map((e, i) => (
          <div key={i} className={`log-entry log-${e.kind}`}>
            <div className="log-icon">
              {e.kind === 'grant' && '✓'}
              {e.kind === 'deny' && '✕'}
              {e.kind === 'guard' && '☺'}
              {e.kind === 'access' && '⚡'}
            </div>
            <div className="log-body">
              <div className="log-title">{e.title}</div>
              <div className="log-who">{e.who}</div>
            </div>
            <div className="log-when">{e.when}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SMALL HELPERS
// ============================================================
function StatBlock({ label, value, note, warn }: { label: string; value: string; note?: string; warn?: boolean }) {
  return (
    <div className="stat-block">
      <div className="sb-label sans">{label}</div>
      <div className="sb-value">
        {value}
        {note && <span className={warn ? 'sb-pill warn' : 'sb-pill'}>{note}</span>}
      </div>
    </div>
  );
}

function QuickCard({ label, desc, icon, onClick }: { label: string; desc: string; icon: string; onClick: () => void }) {
  return (
    <button className="quick-card" onClick={onClick} type="button">
      <div className="qc-icon">
        {icon === 'lock' && '🔒'}
        {icon === 'people' && '👥'}
        {icon === 'clock' && '⏱'}
      </div>
      <div className="qc-info">
        <div className="qc-label">{label}</div>
        <div className="qc-desc">{desc}</div>
      </div>
      <div className="qc-arrow">→</div>
    </button>
  );
}

function EmptyState({ msg }: { msg: string }) {
  return <div className="empty-state">{msg}</div>;
}

function RecoveryStep({ n, title, body, done, active }: { n: string; title: string; body: string; done?: boolean; active?: boolean }) {
  return (
    <div className={`rec-step ${done ? 'done' : ''} ${active ? 'active' : ''}`}>
      <div className="rec-dot">{done ? '✓' : n}</div>
      <div>
        <div className="rec-title">{title}</div>
        <div className="rec-body">{body}</div>
      </div>
    </div>
  );
}
