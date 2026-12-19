import { useState } from 'react';
import { PROFILE, SKILL_GROUPS, STATS } from '../data/portfolioData';

export function AboutSection() {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];

  return (
    <section className="sezione storia-sezione" id="sobre-mi" aria-labelledby="about-title">
      <div className="contenitore">
        {/* Figma-inspired Stats Card Strip */}
        <div className="stats-band" aria-label="Resumen en cifras">
          {STATS.map((stat) => (
            <article className="stat-card" key={stat.index}>
              <div className="stat-card-top">
                <span className="occhiello-numero">{stat.index}</span>
                <span className="stat-card-label">{stat.label}</span>
              </div>
              <strong className="stat-card-value">{stat.value}</strong>
              <p className="stat-card-note">{stat.note}</p>
            </article>
          ))}
        </div>

        {/* Editorial About Split (adapted from #storia + dl.fatti) */}
        <div className="storia-grid">
          <div className="storia-col-sx">
            <span className="occhiello">
              <span className="occhiello-numero">01</span>
              SOBRE MÍ & TRAYECTORIA
            </span>
            <h2 className="titolo-sezione" id="about-title">
              Mi curiosidad
              <br />
              se traduce en{' '}
              <span className="sottolineato">
                interfaces
                <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 13 Q 110 2, 216 11" />
                </svg>
              </span>
              .
            </h2>
            <p className="testo-lead">{PROFILE.biography}</p>

            <blockquote className="obiettivo-nota">
              <span className="mano obiettivo-label">Mi objetivo profesional</span>
              <p>{PROFILE.objective}</p>
            </blockquote>

            <dl className="fatti-lista">
              {PROFILE.facts.map((fact) => (
                <div className="fatti-riga" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="storia-col-dx">
            <div className="skills-quaderno">
              <div className="skills-head">
                <div>
                  <span className="occhiello">
                    <span className="occhiello-numero">02</span>
                    STACK & CAPACIDADES
                  </span>
                  <h3>Herramientas con las que construyo</h3>
                </div>
                <span className="mano skills-nota">actualizado 2026</span>
              </div>

              <div className="skills-tabs" role="tablist" aria-label="Categorías de habilidades">
                {SKILL_GROUPS.map((group) => {
                  const isActive = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`skill-tab ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveGroupId(group.id)}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              <ul className="skills-bars" role="tabpanel">
                {activeGroup.items.map((skill) => (
                  <li key={skill.name} className="skill-row">
                    <div className="skill-row-head">
                      <span>{skill.name}</span>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-track" aria-hidden="true">
                      <span style={{ transform: `scaleX(${skill.level / 100})` }} />
                    </div>
                  </li>
                ))}
              </ul>

              <p className="skills-footnote">
                Enfoque centrado en frontend: arquitectura de componentes, sistemas de diseño en Figma y rendimiento en navegador.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
