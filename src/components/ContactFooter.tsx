import { ArrowUp, ArrowUpRight, Github, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  return (
    <>
      <section className="sezione finale-sezione" id="contacto" aria-labelledby="contact-title">
        <div className="contenitore finale-centro">
          <span className="occhiello">
            <span className="occhiello-numero">07</span>
            EL PRIMER PASO
          </span>

          <h2 className="titolo-sezione" id="contact-title">
            Hablemos de tu próximo{' '}
            <span className="sottolineato">
              proyecto
              <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 13 Q 110 2, 216 11" />
              </svg>
            </span>
            .
          </h2>

          <p className="testo-lead finale-lead">
            Si buscas un desarrollador frontend comprometido con la calidad visual, la estructura limpia y la experiencia de usuario, me encantará conversar.
          </p>

          <div className="finale-azioni">
            <a className="bottone" href={`mailto:${PROFILE.email}`}>
              <span>Escribir correo</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className="bottone bottone--outline"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} aria-hidden="true" />
              <span>Ver GitHub {PROFILE.handle}</span>
            </a>
          </div>

          <div className="recapiti-grid">
            <div className="recapito">
              <span className="recapito-label">
                <Mail size={13} aria-hidden="true" /> Correo
              </span>
              <a className="link-tratto" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </div>

            <div className="recapito">
              <span className="recapito-label">
                <Phone size={13} aria-hidden="true" /> Teléfono / WhatsApp
              </span>
              <a className="link-tratto" href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                {PROFILE.phone}
              </a>
            </div>

            <div className="recapito">
              <span className="recapito-label">
                <Github size={13} aria-hidden="true" /> Repositorios
              </span>
              <a
                className="link-tratto"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/davidrj123
              </a>
            </div>

            <div className="recapito">
              <span className="recapito-label">
                <MapPin size={13} aria-hidden="true" /> Ubicación
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="piede">
        <div className="contenitore">
          <div className="piede-top">
            <div className="piede-saluto">
              <p className="piede-titolo">
                Paso a paso,
                <br />
                <span className="mano piede-rosa">construyendo la web.</span>
              </p>
              <p className="piede-nota">
                Gracias por recorrer este portafolio. Diseñado y programado en React + TypeScript con estética de cuaderno editorial y referencias de Figma.
              </p>
            </div>

            <div className="piede-colonne">
              <div>
                <h3 className="mano piede-titoletto">el sitio</h3>
                <ul>
                  <li><a href="#inicio">Inicio</a></li>
                  <li><a href="#sobre-mi">Sobre mí</a></li>
                  <li><a href="#proyectos">Proyectos</a></li>
                  <li><a href="#actividades">Laboratorio</a></li>
                  <li><a href="#proceso">Método & FAQ</a></li>
                </ul>
              </div>

              <div>
                <h3 className="mano piede-titoletto">enlaces</h3>
                <ul>
                  <li>
                    <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href={PROFILE.sourceRepoUrl} target="_blank" rel="noopener noreferrer">
                      Repo Académico
                    </a>
                  </li>
                  <li>
                    <a href={PROFILE.figmaRefUrl} target="_blank" rel="noopener noreferrer">
                      Figma Referencias
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mano piede-titoletto">contacto</h3>
                <ul>
                  <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
                  <li><a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a></li>
                  <li><span>{PROFILE.location}</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="piede-fondo">
            <span className="piede-brand">
              <strong>{PROFILE.brandMark}</strong> {PROFILE.fullName} · © 2026
            </span>
            <a className="piede-su" href="#inicio">
              <span>Volver arriba</span>
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
