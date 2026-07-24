import { useState } from 'react';

type PermState = { name: string; desc: string; on: boolean };

export function CaseStudy() {
  const [loginState, setLoginState] = useState<'idle' | 'success'>('idle');
  const [requests, setRequests] = useState([
    { id: 'r1', name: 'Hospital San Juan', desc: 'Solicita ver su tipo de sangre para consulta con Dra. Vega', scope: 'Sólo lectura · una vez · 24 h', status: 'pending' as 'pending' | 'granted' | 'denied' },
    { id: 'r2', name: 'Universidad Central', desc: 'Pide su certificado de notas para inscripción a Maestría', scope: 'Compartir copia verificable · 7 días', status: 'pending' as 'pending' | 'granted' | 'denied' },
  ]);
  const [perms, setPerms] = useState<PermState[]>([
    { name: 'Hospital San Juan', desc: 'Historial clínico · sin caducidad', on: true },
    { name: 'Farmacia Vida', desc: 'Recetas activas · caduca en 3 meses', on: true },
    { name: 'Universidad Central', desc: 'Notas y matrícula · sin caducidad', on: true },
    { name: 'App Bienestar S.A.', desc: 'Historial completo · nunca autorizada', on: false },
  ]);

  function handleLogin() {
    setLoginState('success');
    setTimeout(() => setLoginState('idle'), 3500);
  }

  function respondRequest(id: string, decision: 'granted' | 'denied') {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: decision } : r)));
  }

  function togglePerm(idx: number) {
    setPerms((prev) => prev.map((p, i) => (i === idx ? { ...p, on: !p.on } : p)));
  }

  return (
    <section id="caso">
      <div className="wrap">
        <div className="num-eyebrow sans">
          <span className="n">03</span> · Caso de estudio
        </div>
        <h2>
          Gestión de Identidad Soberana <em>sin claves privadas</em>.
        </h2>
        <p className="lede">
          Persona adulta que administra credenciales de salud (recetas, historial clínico)
          y académicas (matrícula, notas). No domina criptografía. Necesita saber, en todo
          momento, <strong>quién ve qué suyo</strong> y poder cortarlo en un clic. Nunca
          debería memorizar una frase de doce palabras.
        </p>

        <h3>Contraste: la Web3 tradicional vs. la interfaz mitigada</h3>
        <div className="comparison">
          <div className="comp-card bad">
            <span className="cc-tag sans">Antes · Alta carga extrínseca</span>
            <h4>"Firme esta transacción."</h4>
            <p className="sans">
              El usuario enfrenta una firma criptográfica ininteligible, una red que debe
              elegir, un gas fee que debe calcular, y una clave privada que debe custodiar.
            </p>
            <div className="mono-block">
              Sign message:
              <br />
              0x1901f8e2b41c9d…
              <br />
              nonce: 42 · chainId: 1 · gas: 21000
            </div>
          </div>
          <div className="comp-card good">
            <span className="cc-tag sans">Después · Carga extrínseca mitigada</span>
            <h4>"El hospital pide ver su tipo de sangre."</h4>
            <p className="sans">
              El usuario ve una petición en su idioma, con contexto (para qué), alcance
              (una vez, 24 horas), y dos botones humanos: Autorizar o Rechazar.
            </p>
            <div className="mono-block sans" style={{ fontFamily: '-apple-system, sans-serif', fontSize: 13 }}>
              Hospital San Juan solicita su tipo de sangre.
              <br />
              Para consulta con Dra. Vega · una vez · 24 h.
              <br />
              [ Rechazar ] &nbsp;&nbsp; [ Autorizar ]
            </div>
          </div>
        </div>

        <h3>Prototipo interactivo — Pantalla de acceso</h3>
        <p>
          Presione cualquier opción de acceso. Bajo el capó, la cuenta es un smart contract
          (EIP-4337) cuya lógica permite este login sin comprometer soberanía.
        </p>

        <div className="mock">
          <div className="mock-caption">
            <span>Prototipo · Ingreso al gestor DID</span>
            <span>EIP-4337 · interactivo</span>
          </div>
          <div className="mock-body">
            <div className="login-mock">
              <div className="stamp">Cuenta abstraída</div>
              <h5>Su identidad, en sus manos.</h5>
              <p className="lm-sub">
                Ingrese con una cuenta que ya conoce. Nada de claves privadas ni frases
                secretas.
              </p>
              <button className="lm-btn primary lm-clickable" onClick={handleLogin} type="button">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 8h18" />
                </svg>
                Correo institucional
              </button>
              <button className="lm-btn lm-clickable" onClick={handleLogin} type="button">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.35 11.1H12v2.9h5.35c-.23 1.5-1.72 4.4-5.35 4.4-3.22 0-5.85-2.67-5.85-5.95s2.63-5.95 5.85-5.95c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.6 3.98 14.5 3 12 3 6.98 3 3 6.98 3 12s3.98 9 9 9c5.2 0 8.65-3.65 8.65-8.79 0-.59-.06-1.04-.15-1.5z" />
                </svg>
                Continuar con Google
              </button>
              <button className="lm-btn lm-clickable" onClick={handleLogin} type="button">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="6" y="2" width="12" height="20" rx="2" />
                  <path d="M12 18h.01" />
                </svg>
                Código en mi celular
              </button>

              {loginState === 'success' && (
                <div className="login-success">
                  <span className="ls-check">✓</span>
                  <div>
                    <strong>Acceso concedido</strong>
                    <p>El contrato EIP-4337 validó su identidad. Sin frases semilla, sin firmas criptográficas expuestas.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <h3>Prototipo interactivo — Solicitudes pendientes</h3>
        <p>
          Cada aplicación externa que quiera ver un dato suyo aparece como petición en
          lenguaje humano. <strong>Autorizar</strong> o <strong>Rechazar</strong> se
          repiten en toda la interfaz — un solo esquema mental (Sweller: carga relevante
          potenciada).
        </p>

        <div className="mock">
          <div className="mock-caption">
            <span>Prototipo · Solicitudes de acceso</span>
            <span>interactivo</span>
          </div>
          <div className="mock-body req-list">
            {requests.map((r) => (
              <div className={`req-card req-${r.status}`} key={r.id}>
                <div className="req-info">
                  <span className="req-name">{r.name}</span>
                  <span className="req-desc">{r.desc}</span>
                  <span className="req-scope">{r.scope}</span>
                </div>
                {r.status === 'pending' ? (
                  <div className="req-actions">
                    <button className="req-btn ghost" onClick={() => respondRequest(r.id, 'denied')}>
                      Rechazar
                    </button>
                    <button className="req-btn primary" onClick={() => respondRequest(r.id, 'granted')}>
                      Autorizar
                    </button>
                  </div>
                ) : (
                  <div className={`req-result req-${r.status}`}>
                    {r.status === 'granted' ? '✓ Autorizada' : '✕ Rechazada'}
                    <button className="req-undo" onClick={() => setRequests((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'pending' } : x)))}>
                      deshacer
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <h3>Prototipo interactivo — Permisos activos</h3>
        <p>
          Cada aplicación tiene un interruptor binario. Encendido: acceso; apagado: se
          corta al instante. Prueba a cambiarlos — la revocación es inmediata y no requiere
          firmar nada críptico.
        </p>

        <div className="mock">
          <div className="mock-caption">
            <span>Prototipo · Permisos de datos</span>
            <span>WCAG 2.1 AA · interactivo</span>
          </div>
          <div className="mock-body">
            {perms.map((p, i) => (
              <button
                key={p.name}
                className="toggle-mock toggle-clickable"
                onClick={() => togglePerm(i)}
                type="button"
                aria-pressed={p.on}
              >
                <div className="tm-info">
                  <span className="tm-name">{p.name}</span>
                  <span className="tm-desc">
                    {p.on ? 'Acceso activo' : 'Acceso revocado'} · {p.desc}
                  </span>
                </div>
                <div className={p.on ? 'tm-switch' : 'tm-switch off'} />
              </button>
            ))}
            <p className="perms-note sans">
              {perms.filter((p) => p.on).length} de {perms.length} aplicaciones tienen
              acceso activo en este momento.
            </p>
          </div>
        </div>

        <h3>Prototipo — Panel de identidad</h3>
        <p>
          La identidad se presenta como un documento oficial: nombre, rol, sello de
          vigencia, y una única línea con el DID en formato acortado. El código completo
          existe en el sistema, pero no ocupa espacio en la cabeza del usuario.
        </p>

        <div className="mock">
          <div className="mock-caption">
            <span>Prototipo · Tarjeta de identidad soberana</span>
            <span>did:ethr</span>
          </div>
          <div className="mock-body">
            <div className="id-mock">
              <div>
                <div className="im-tag">Identidad verificada</div>
                <div className="im-name">
                  María González
                  <br />
                  Rojas
                </div>
                <div className="im-role">Estudiante · Paciente · Ciudadana</div>
                <span className="im-did">did:ethr:0x4A…7E2B</span>
              </div>
              <div className="im-seal">
                <span className="im-seal-lbl">VIGENTE</span>
                <span className="im-seal-check">✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
