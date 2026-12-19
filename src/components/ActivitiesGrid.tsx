import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ACTIVITIES, type ActivityItem } from '../data/portfolioData';

interface ActivitiesGridProps {
  onSelectActivity: (activity: ActivityItem) => void;
}

type ActivityFilter = 'all' | 'práctica' | 'investigación';

export function ActivitiesGrid({ onSelectActivity }: ActivitiesGridProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ActivityFilter>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACTIVITIES.filter((item) => {
      const matchesType = filter === 'all' || item.activityType === filter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesType && matchesQuery;
    });
  }, [query, filter]);

  const visibleItems = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section className="sezione articoli-sezione" id="actividades" aria-labelledby="activities-title">
      <div className="contenitore">
        <div className="sezione-testa">
          <div className="sezione-testa-sx">
            <span className="occhiello">
              <span className="occhiello-numero">04</span>
              LABORATORIO & EVIDENCIAS
            </span>
            <h2 className="titolo-sezione" id="activities-title">
              Prácticas reales,
              <br />
              apuntes de <span className="parola-luce">campo</span>.
            </h2>
          </div>

          <div className="sezione-testa-dx">
            <p className="testo-lead">
              Registro visual de mis entregas técnicas, investigaciones de frontend y laboratorios documentados con evidencias originales.
            </p>
            <div className="lab-toolbar">
              <label className="lab-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar tema o tecnología..."
                  aria-label="Buscar actividades por tema o tecnología"
                />
              </label>

              <div className="filtri-pillole" role="group" aria-label="Filtrar actividades">
                {(
                  [
                    { id: 'all', label: 'Todas' },
                    { id: 'práctica', label: 'Prácticas' },
                    { id: 'investigación', label: 'Investigaciones' },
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
        </div>

        {visibleItems.length === 0 ? (
          <div className="lab-vuoto">
            <p className="mano">Sin coincidencias por ahora…</p>
            <span>Prueba con otro término como HTML5, CSS3, JavaScript o Git.</span>
          </div>
        ) : (
          <div className="articoli-grid">
            {visibleItems.map((item) => (
              <article
                className="articolo-carta"
                key={item.id}
                style={{ '--card-rot': `${item.rotation}deg` } as React.CSSProperties}
              >
                <span
                  className="washi-tape"
                  style={{ '--tape-color': item.tapeColor } as React.CSSProperties}
                  aria-hidden="true"
                />

                <button
                  type="button"
                  className="articolo-trigger"
                  onClick={() => onSelectActivity(item)}
                  aria-label={`Abrir evidencia de ${item.title}`}
                >
                  {item.image && (
                    <div className="articolo-foto">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    </div>
                  )}

                  <div className="articolo-meta">
                    <span className="articolo-cat">{item.category}</span>
                    <span className="mano articolo-data">{item.dateLabel}</span>
                  </div>

                  <h3 className="articolo-titolo">{item.title}</h3>
                  <p className="articolo-desc">{item.description}</p>
                </button>
              </article>
            ))}
          </div>
        )}

        {filtered.length > 6 && (
          <div className="articoli-more">
            <button
              type="button"
              className="bottone bottone--outline"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Mostrar menos entregas' : `Ver todas las entregas (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
