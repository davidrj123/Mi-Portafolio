import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  return (
    <section className="apertura" id="inicio" aria-labelledby="hero-title">
      <div className="contenitore apertura-grid">
        <div className="apertura-testo">
          <div className="stato-vivo">
            <span className="punto-vivo" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="titolo-hero" id="hero-title">
            Diseño interfaces
            <br />
            que se sienten <span className="parola-luce">vivas</span>
            <br />
            en cada detalle.
          </h1>

          <p className="testo-lead apertura-lead">
            <strong>Hola, soy {PROFILE.shortName}.</strong> {PROFILE.heroLead}
          </p>

          <div className="apertura-azioni">
            <a className="bottone" href="#proyectos">
              <span>Ver proyectos</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="bottone bottone--outline" href="#sobre-mi">
              <span>Sobre mí</span>
            </a>
          </div>

          <div className="apertura-chips" aria-label="Áreas principales">
            <span>React & TypeScript</span>
            <span>Sistemas Figma</span>
            <span>CSS Motion</span>
            <span>WCAG AA</span>
          </div>
        </div>

        <div className="apertura-visivo">
          <div className="hero-polaroid">
            <span className="washi-tape" aria-hidden="true" />
            <div className="hero-polaroid-media tinta-azzurro">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                width={540}
                height={620}
                fetchPriority="high"
              />
            </div>
            <div className="hero-polaroid-footer">
              <div>
                <span className="mano hero-polaroid-firma">Guillermo Rojas</span>
                <span className="hero-polaroid-meta">Frontend · {PROFILE.location}</span>
              </div>
              <span className="hero-polaroid-pill">
                <Sparkles size={13} aria-hidden="true" />
                2026
              </span>
            </div>
          </div>

          <div className="hero-nota-floating" aria-hidden="true">
            <span className="mano">“Código limpio + ojo de diseño”</span>
          </div>
        </div>
      </div>

      <div className="contenitore apertura-fondo">
        <span className="apertura-meta">{PROFILE.university}</span>
        <a className="scorri" href="#sobre-mi">
          <span>DESPLAZA PARA EXPLORAR</span>
          <ArrowDown size={15} className="scorri-freccia" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
