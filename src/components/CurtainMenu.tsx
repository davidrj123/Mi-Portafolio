import { useEffect } from 'react';
import { ArrowUpRight, Github, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface CurtainMenuProps {
  open: boolean;
  onClose: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio', note: 'Presentación' },
  { href: '#sobre-mi', label: 'Sobre mí', note: 'Historia & Stack' },
  { href: '#proyectos', label: 'Proyectos', note: '6 casos de estudio' },
  { href: '#actividades', label: 'Laboratorio', note: 'Prácticas & Evidencias' },
  { href: '#proceso', label: 'Proceso & FAQ', note: 'Método + Figma' },
  { href: '#testimonios', label: 'Voces', note: 'Recomendaciones' },
  { href: '#contacto', label: 'Contacto', note: 'Hablemos' },
];

export function CurtainMenu({ open, onClose }: CurtainMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id="curtain-menu"
      className={`menu-tendina ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
    >
      <div className="menu-tendina-inner">
        <nav className="menu-lista" aria-label="Navegación principal">
          <ol>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={onClose} tabIndex={open ? 0 : -1}>
                  <span className="menu-voce-label">{item.label}</span>
                  <span className="menu-voce-nota">{item.note}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <aside className="menu-gruppo">
          <p className="mano menu-gruppo-titolo">acceso directo</p>
          <p className="menu-gruppo-desc">
            {PROFILE.role} en {PROFILE.location}. Enfocado en interfaces limpias, accesibles y sistemas de diseño.
          </p>

          <div className="menu-gruppo-colonne">
            <div>
              <span className="menu-micro-label">ENLACES</span>
              <ul>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? 0 : -1}
                  >
                    <Github size={15} aria-hidden="true" />
                    GitHub {PROFILE.handle}
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.figmaRefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? 0 : -1}
                  >
                    <ArrowUpRight size={15} aria-hidden="true" />
                    Referencias en Figma
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.sourceRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? 0 : -1}
                  >
                    <ArrowUpRight size={15} aria-hidden="true" />
                    Portafolio Académico Base
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="menu-micro-label">CONTACTO DIRECTO</span>
              <ul>
                <li>
                  <a href={`mailto:${PROFILE.email}`} tabIndex={open ? 0 : -1}>
                    <Mail size={15} aria-hidden="true" />
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} tabIndex={open ? 0 : -1}>
                    <Phone size={15} aria-hidden="true" />
                    {PROFILE.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <a
            className="bottone menu-cta-btn"
            href="#contacto"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            <span>Iniciar conversación</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </aside>
      </div>

      <div className="menu-piede">
        <span>{PROFILE.university}</span>
        <span>{PROFILE.location} · 2026</span>
      </div>
    </div>
  );
}
