import { useEffect, useState } from 'react';
import { Pause, Play, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
}

export function Header({
  menuOpen,
  onToggleMenu,
  reducedMotion,
  onToggleMotion,
  largeText,
  onToggleLargeText,
}: HeaderProps) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`testata ${compact ? 'compatta' : ''} ${menuOpen ? 'menu-aperto' : ''}`}>
      <div className="testata-inner">
        <a className="brand-wordmark" href="#inicio" aria-label={`${PROFILE.shortName}, ir al inicio`}>
          <span className="brand-badge" aria-hidden="true">
            {PROFILE.brandMark}
          </span>
          <span className="brand-text">
            <strong>Guillermo</strong>
            <span>Rojas</span>
          </span>
        </a>

        <div className="testata-azioni">
          <button
            type="button"
            className={`pillola pillola-pref ${reducedMotion ? 'is-active' : ''}`}
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Reanudar animaciones' : 'Pausar animaciones'}
          >
            {reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{reducedMotion ? 'Reanudar' : 'Pausar'}</span>
          </button>

          <button
            type="button"
            className={`pillola pillola-pref ${largeText ? 'is-active' : ''}`}
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            title="Alternar tamaño de texto ampliado"
          >
            <span className="pillola-a">A+</span>
          </button>

          <a className="pillola pillola-cta" href="#contacto">
            <span>Hablemos</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className={`pillola pillola-menu ${menuOpen ? 'is-open' : ''}`}
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="curtain-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
            <span className="pillola-puntini" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
