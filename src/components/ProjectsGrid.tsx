import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

type OriginFilter = 'all' | 'Real' | 'Concepto Senior';

export function ProjectsGrid({ onSelectProject }: ProjectsGridProps) {
  const [filter, setFilter] = useState<OriginFilter>('all');

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.origin === filter);

  return (
    <section className="sezione percorsi-sezione" id="proyectos" aria-labelledby="projects-title">
      <div className="contenitore">
        <div className="sezione-testa">
          <div className="sezione-testa-sx">
            <span className="occhiello">
              <span className="occhiello-numero">03</span>
              PROYECTOS SELECCIONADOS
            </span>
            <h2 className="titolo-sezione" id="projects-title">
              Cada proyecto resuelve
              <br />
              un reto{' '}
              <span className="sottolineato">
                a su manera
                <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 13 Q 110 2, 216 11" />
                </svg>
              </span>
              .
            </h2>
          </div>

          <div className="sezione-testa-dx">
            <p className="testo-lead">
              Casos reales de mi repositorio académico junto a propuestas frontend de arquitectura, sistemas de diseño y visualización de datos.
            </p>
            <div className="filtri-pillole" role="group" aria-label="Filtrar proyectos">
              {(
                [
                  { id: 'all', label: `Todos (${PROJECTS.length})` },
                  { id: 'Real', label: 'Académicos Reales' },
                  { id: 'Concepto Senior', label: 'Arquitectura UI' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`filtro-btn ${filter === tab.id ? 'is-active' : ''}`}
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="schede-grid">
          {filtered.map((project) => (
            <article className="scheda" key={project.id}>
              <button
                type="button"
                className={`cornice-scheda ${project.tint}`}
                onClick={() => onSelectProject(project)}
                aria-label={`Ver detalles del proyecto ${project.title}`}
              >
                <div className="cornice-meta">
                  <span className="cornice-index">{project.index}</span>
                  <span className="cornice-badge">{project.origin}</span>
                </div>

                {project.image ? (
                  <div
                    className={`cornice-media ${project.imageFit === 'contain' ? 'cornice-media--contain' : ''}`}
                    style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="eager"
                      decoding="async"
                      style={{
                        objectFit: project.imageFit ?? 'cover',
                        objectPosition: project.imagePosition ?? 'center',
                      }}
                    />
                  </div>
                ) : (
                  <div className="cornice-mockup" aria-hidden="true">
                    <div className="mockup-bar">
                      <i />
                      <i />
                      <i />
                      <span>{project.id}.tsx</span>
                    </div>
                    <div className="mockup-body">
                      <span className="mockup-glyph">{project.accentGlyph}</span>
                      <div className="mockup-stats">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <strong>{metric.value}</strong>
                            <span>{metric.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </button>

              <div className="scheda-corpo">
                <div className="scheda-etichette">
                  <Layers size={13} aria-hidden="true" />
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="scheda-titolo">
                  <button type="button" onClick={() => onSelectProject(project)}>
                    <span>{project.title}</span>
                    <span className="freccia" aria-hidden="true">
                      <ArrowRight size={22} />
                    </span>
                  </button>
                </h3>

                <p className="scheda-desc">{project.description}</p>

                <div className="scheda-footer">
                  <div className="scheda-link" aria-label="Tecnologías usadas">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="scheda-apri"
                    onClick={() => onSelectProject(project)}
                  >
                    Caso de estudio
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
