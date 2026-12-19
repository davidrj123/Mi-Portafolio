import { TESTIMONIALS } from '../data/portfolioData';

export function TestimonialsSection() {
  return (
    <section className="sezione voci-sezione" id="testimonios" aria-labelledby="voices-title">
      <div className="contenitore">
        <div className="voci-testa">
          <span className="occhiello">
            <span className="occhiello-numero">06</span>
            VOCES & RECOMENDACIONES
          </span>
          <h2 className="titolo-sezione" id="voices-title">
            Lo que dicen quienes
            <br />
            trabajaron conmigo.
          </h2>
        </div>

        <div className="voci-grid">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className={`biglietto ${idx === 1 ? 'biglietto-due' : ''}`}
              style={{ '--card-rot': `${item.rotation}deg` } as React.CSSProperties}
            >
              <span
                className="washi-tape"
                style={{ '--tape-color': item.tapeColor } as React.CSSProperties}
                aria-hidden="true"
              />
              <blockquote className="mano biglietto-citazione">“{item.quote}”</blockquote>
              <footer className="biglietto-piede">
                <div>
                  <strong className="biglietto-autore">{item.author}</strong>
                  <span className="biglietto-ruolo">{item.role}</span>
                </div>
                <span className="biglietto-fonte">{item.source}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
