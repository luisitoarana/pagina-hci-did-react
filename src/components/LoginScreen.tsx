export function LoginScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="login-screen">
      <div className="login-screen-inner">
        <div className="login-brand">
          <div className="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s-8-4-8-12V5l8-3 8 3v5c0 8-8 12-8 12z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="brand-eyebrow">Identidad Soberana</div>
            <div className="brand-name">DID Manager</div>
          </div>
        </div>

        <div className="login-hero">
          <span className="stamp">EIP-4337 · Cuenta abstraída</span>
          <h1>Su identidad, en sus manos.</h1>
          <p>
            Ingrese con una cuenta que ya conoce. Nada de claves privadas ni frases
            secretas — su identidad digital se protege sola.
          </p>
        </div>

        <div className="login-btns">
          <button className="login-cta primary" onClick={onEnter} type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M3 8h18" />
            </svg>
            Correo institucional
          </button>
          <button className="login-cta" onClick={onEnter} type="button">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.35 11.1H12v2.9h5.35c-.23 1.5-1.72 4.4-5.35 4.4-3.22 0-5.85-2.67-5.85-5.95s2.63-5.95 5.85-5.95c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.6 3.98 14.5 3 12 3 6.98 3 3 6.98 3 12s3.98 9 9 9c5.2 0 8.65-3.65 8.65-8.79 0-.59-.06-1.04-.15-1.5z" />
            </svg>
            Continuar con Google
          </button>
          <button className="login-cta" onClick={onEnter} type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="2" width="12" height="20" rx="2" />
              <path d="M12 18h.01" />
            </svg>
            Código en mi celular
          </button>
        </div>

        <div className="login-divider">
          <span>Recuperación</span>
        </div>

        <button className="login-cta ghost" onClick={onEnter} type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 11l-3-3-3 3M20 8v10" />
          </svg>
          Perdí acceso — recuperar con mis guardianes
        </button>

        <p className="login-note">
          Sus guardianes de confianza pueden ayudarle a recuperar el acceso sin que usted
          memorice ninguna clave. Nadie ve sus datos sin su permiso.
        </p>
      </div>
    </div>
  );
}
