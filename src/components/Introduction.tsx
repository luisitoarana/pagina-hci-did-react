export function Introduction() {
  return (
    <section id="intro">
      <div className="wrap">
        <div className="num-eyebrow sans">
          <span className="n">01</span> · Introducción y enfoque
        </div>
        <h2>
          La interfaz que no se ve <em>es la que mejor funciona</em>.
        </h2>
        <p className="lede">
          Los entornos Web3 imponen a los usuarios comunes un vocabulario que no les
          pertenece: firmas criptográficas, hashes, redes, frases semilla de 12 palabras.
          Este trabajo demuestra que ese vocabulario <strong>no es requisito del sistema</strong>,
          sino un artefacto de diseño evitable mediante metodología científica.
        </p>

        <h3>Objetivos académicos</h3>
        <ol className="obj-list sans">
          <li>
            <div className="obj-body">
              Aplicar con criterio científico <strong>estándares internacionales de usabilidad
              y accesibilidad</strong> (ISO 9241-210 y WCAG 2.1) sobre sistemas distribuidos.
            </div>
          </li>
          <li>
            <div className="obj-body">
              Validar la <strong>arquitectura de información</strong> mediante metodologías
              empíricas como <em>Card Sorting</em> cuantitativo, adaptando los menús al
              modelo mental del usuario.
            </div>
          </li>
          <li>
            <div className="obj-body">
              Mitigar el <strong>estrés de procesamiento asíncrono</strong> mediante
              microinteracciones fundamentadas en la psicología de la percepción temporal.
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
