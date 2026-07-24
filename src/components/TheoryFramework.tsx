export function TheoryFramework() {
  return (
    <section id="marco">
      <div className="wrap">
        <div className="num-eyebrow sans">
          <span className="n">02</span> · Marco teórico — Sweller (1988)
        </div>
        <h2>
          Tres cargas compiten por su <em>memoria de trabajo</em>.
        </h2>
        <p className="lede">
          John Sweller propuso en 1988 que la memoria de trabajo humana procesa información
          de forma activa durante 15 a 30 segundos, con una capacidad muy limitada (Miller:
          7 ± 2 elementos). El diseño instruccional — y por extensión el diseño de
          interfaces — debe repartir la carga cognitiva con criterio: reducir lo
          prescindible, aceptar lo inherente y potenciar lo que enseña.
        </p>

        <div className="clt-grid">
          <div>
            <svg
              className="clt-svg"
              viewBox="0 0 400 340"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Diagrama del triángulo de las tres cargas cognitivas de Sweller"
            >
              <polygon points="200,40 370,300 30,300" fill="var(--paper-2)" stroke="var(--line)" strokeWidth="1" />
              <polygon points="200,40 285,170 115,170" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1" />
              <text x="200" y="120" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fontWeight="700" letterSpacing="2" fill="var(--gold)">INTRÍNSECA</text>
              <text x="200" y="145" textAnchor="middle" fontFamily="Charter, Georgia, serif" fontSize="12" fontStyle="italic" fill="var(--ink-2)">Complejidad del dominio</text>
              <polygon points="115,170 200,300 30,300" fill="var(--terra-soft)" stroke="var(--terra)" strokeWidth="1" />
              <text x="115" y="235" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fontWeight="700" letterSpacing="2" fill="var(--terra)">EXTRÍNSECA</text>
              <text x="115" y="258" textAnchor="middle" fontFamily="Charter, Georgia, serif" fontSize="12" fontStyle="italic" fill="var(--ink-2)">Distracción</text>
              <text x="115" y="273" textAnchor="middle" fontFamily="Charter, Georgia, serif" fontSize="12" fontStyle="italic" fill="var(--ink-2)">innecesaria</text>
              <polygon points="200,300 370,300 285,170" fill="var(--moss-soft)" stroke="var(--moss)" strokeWidth="1" />
              <text x="285" y="235" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fontWeight="700" letterSpacing="2" fill="var(--moss)">RELEVANTE</text>
              <text x="285" y="258" textAnchor="middle" fontFamily="Charter, Georgia, serif" fontSize="12" fontStyle="italic" fill="var(--ink-2)">Facilita el</text>
              <text x="285" y="273" textAnchor="middle" fontFamily="Charter, Georgia, serif" fontSize="12" fontStyle="italic" fill="var(--ink-2)">aprendizaje</text>
              <circle cx="200" cy="215" r="26" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
              <text x="200" y="211" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="9" fontWeight="700" letterSpacing="1.5" fill="var(--ink-3)">TCC</text>
              <text x="200" y="224" textAnchor="middle" fontFamily="Charter, Georgia, serif" fontSize="10" fontStyle="italic" fill="var(--ink)">Sweller</text>
            </svg>
          </div>
          <div className="clt-legend sans">
            <div className="lg-item lg-intr">
              <div className="lg-label">
                <span className="lg-dot"></span>Intrínseca
              </div>
              <div className="lg-body">
                La complejidad propia de la tarea. Un DID <em>es</em> un identificador
                criptográfico verificable — eso no puede eliminarse, sólo aceptarse y
                expresarse en términos humanos.
              </div>
            </div>
            <div className="lg-item lg-extr">
              <div className="lg-label">
                <span className="lg-dot"></span>Extrínseca
              </div>
              <div className="lg-body">
                Ruido añadido por el diseño: jerga innecesaria, decisiones prematuras,
                campos irrelevantes. Es carga <strong>eliminable</strong> — y el objetivo
                de este trabajo.
              </div>
            </div>
            <div className="lg-item lg-germ">
              <div className="lg-label">
                <span className="lg-dot"></span>Relevante
              </div>
              <div className="lg-body">
                Esfuerzo útil que construye esquemas mentales. Se potencia con
                consistencia, repetición del mismo patrón y vocabulario coherente entre
                pantallas.
              </div>
            </div>
          </div>
        </div>

        <div className="pull">
          <q>
            La sobrecarga de la memoria de trabajo
            <br />
            afecta directamente el aprendizaje,
            <br />
            el desempeño y la toma de decisiones.
          </q>
          <cite>— Sweller, van Merriënboer &amp; Paas (2019)</cite>
        </div>

        <h3>Arquitectura cognitiva humana</h3>
        <p>
          La información se procesa en tres sistemas de memoria interconectados. Cualquier
          interfaz razonable respeta sus umbrales:
        </p>
        <ol className="obj-list sans">
          <li>
            <div className="obj-body">
              <strong>Memoria sensorial.</strong> Retiene estímulos entre 1 y 3 segundos.
              Aquí se decide si algo merece atención — de ahí la importancia del contraste,
              la jerarquía y el foco visual.
            </div>
          </li>
          <li>
            <div className="obj-body">
              <strong>Memoria de trabajo.</strong> Procesa información activa durante 15 a
              30 segundos con capacidad limitada (7 ± 2). Ningún flujo debe exigir sostener
              más elementos que este umbral.
            </div>
          </li>
          <li>
            <div className="obj-body">
              <strong>Memoria a largo plazo.</strong> Almacena de forma prácticamente
              ilimitada mediante esquemas. Los patrones repetidos consistentemente se
              automatizan y liberan la memoria de trabajo.
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
