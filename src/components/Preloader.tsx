import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onDone();
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += current < 70 ? 14 : 9;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => setClosing(true), 120);
        window.setTimeout(() => onDone(), 540);
      } else {
        setProgress(current);
      }
    }, 38);

    return () => window.clearInterval(interval);
  }, [onDone]);

  return (
    <div
      className={`carico ${closing ? 'carico--chiuso' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Cargando portafolio"
    >
      <div className="carico-top">
        <span className="carico-mark">{PROFILE.brandMark}</span>
        <span className="occhiello">
          <span className="occhiello-numero">26</span>
          PORTAFOLIO FRONTEND
        </span>
      </div>

      <div className="carico-centro">
        <p className="mano carico-frase">Un paso a la vez, construyendo la web.</p>
        <div className="carico-linea" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>

      <div className="carico-piede">
        <span className="carico-nome">{PROFILE.fullName}</span>
        <span className="carico-numero" aria-hidden="true">
          {String(progress).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
