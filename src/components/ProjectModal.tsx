import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ActivityItem, ProjectItem } from '../data/portfolioData';

export type ModalDetail =
  | { kind: 'project'; item: ProjectItem }
  | { kind: 'activity'; item: ActivityItem }
  | null;

interface ProjectModalProps {
  detail: ModalDetail;
  onClose: () => void;
}

export function ProjectModal({ detail, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!detail) return;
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
  }, [detail, onClose]);

  if (!detail) return null;

  const isProject = detail.kind === 'project';
  const item = detail.item;

  return (
    <div
      className="modale-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modale-carta" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modale-chiudi"
          onClick={onClose}
          aria-label="Cerrar ventana de detalle"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="modale-header">
          <span className="occhiello">
            <span className="occhiello-numero">{isProject ? detail.item.index : 'LAB'}</span>
            {item.category}
          </span>
          <h3 id="modal-title" className="titolo-grande">
            {item.title}
          </h3>
          {isProject && <p className="modale-subtitle">{detail.item.subtitle}</p>}
        </div>

        {item.image && (
          <div className={`modale-media ${isProject ? detail.item.tint : 'tinta-alba'}`}>
            <img src={item.image} alt={item.imageAlt} />
          </div>
        )}

        {isProject && (
          <div className="modale-metrics">
            {detail.item.metrics.map((m) => (
              <div key={m.label} className="modale-metric-box">
                <span>{m.label}</span>
                <strong>{m.value}</strong>
              </div>
            ))}
          </div>
        )}

        <div className="modale-body">
          <p>{item.fullDescription}</p>

          <div className="modale-notes">
            <div>
              <span className="mano modale-note-title">Lo que aprendí</span>
              <p>{item.learnings}</p>
            </div>
            <div>
              <span className="mano modale-note-title">Reflexión técnica</span>
              <p>{item.reflection}</p>
            </div>
          </div>

          <div className="scheda-link">
            {item.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="modale-footer">
          {isProject && detail.item.repoUrl && (
            <a
              className="bottone"
              href={detail.item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Ver repositorio en GitHub</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          <button type="button" className="bottone bottone--outline" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
