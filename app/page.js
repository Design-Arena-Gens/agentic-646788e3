import Image from "next/image";

const highlights = [
  {
    title: "Asesoría Integral",
    copy:
      "Evaluamos tu inmueble con análisis comparativo de mercado y estrategias personalizadas de venta."
  },
  {
    title: "Red de Compradores",
    copy:
      "Acceso a una base de inversionistas calificados y clientes listos para cerrar operaciones."
  },
  {
    title: "Experiencia 360°",
    copy:
      "Fotografía profesional, home staging, tours virtuales y estrategias digitales de alto impacto."
  }
];

export default function Page() {
  return (
    <main className="flyer">
      <div className="flyer__gradient" />
      <div className="flyer__noise" />

      <article className="flyer__card">
        <header className="flyer__header">
          <Image
            src="/logo.svg"
            alt="Logotipo de Eje 360"
            width={128}
            height={64}
            priority
            className="flyer__logo"
          />
          <div className="flyer__badge">Compra · Venta · Inversión</div>
        </header>

        <section className="flyer__hero">
          <p className="flyer__tagline">Tu próximo movimiento inmobiliario comienza aquí.</p>
          <h1 className="flyer__title">
            Transformamos operaciones
            <span> inmobiliarias en experiencias seguras.</span>
          </h1>
          <p className="flyer__lead">
            En Eje 360 te acompañamos de principio a fin para que comprar o vender tu inmueble
            sea ágil, transparente y rentable. Diseñamos estrategias frescas con tecnología
            líder y un enfoque profundamente humano.
          </p>
          <div className="flyer__cta">
            <a href="tel:+525550001111" className="flyer__button flyer__button--primary">
              Agenda tu sesión estratégica
            </a>
            <a href="mailto:hola@eje360.com" className="flyer__button flyer__button--ghost">
              Recibe una valuación gratuita
            </a>
          </div>
        </section>

        <section className="flyer__highlights">
          {highlights.map(({ title, copy }) => (
            <div key={title} className="flyer__highlight">
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </section>

        <section className="flyer__confidence">
          <div className="flyer__confidence-copy">
            <h2>Confianza que se siente desde el primer contacto</h2>
            <p>
              Certificados ante notario, asesoría legal y financiera, y un ecosistema de aliados en
              crédito hipotecario para garantizar cierres impecables. Operamos con transparencia y
              métricas en tiempo real para que siempre tengas el control.
            </p>
          </div>
          <ul className="flyer__stats">
            <li>
              <strong>+180</strong>
              <span>familias asesoradas</span>
            </li>
            <li>
              <strong>12 días</strong>
              <span>promedio de comercialización</span>
            </li>
            <li>
              <strong>92%</strong>
              <span>ventas al precio listado</span>
            </li>
          </ul>
        </section>

        <footer className="flyer__footer">
          <div className="flyer__contact">
            <span>CDMX · Estado de México · Querétaro</span>
            <span>+52 55 5000 1111 · hola@eje360.com</span>
            <span>@eje360inmuebles</span>
          </div>
          <div className="flyer__footnote">
            <span>Visita nuestro showroom digital</span>
            <span>www.eje360.com</span>
          </div>
        </footer>
      </article>
    </main>
  );
}
