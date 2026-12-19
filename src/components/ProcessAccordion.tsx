import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ACCORDION_ITEMS, PROCESS_STEPS } from '../data/portfolioData';

export function ProcessAccordion() {
  const [openId, setOpenId] = useState<string>(ACCORDION_ITEMS[0].id);

  return (
    <section className="sezione processo-sezione" id="proceso" aria-labelledby="process-title">
      <div className="contenitore">
        <div className="sezione-testa">
          <div className="sezione-testa-sx">
            <span className="occhiello">
              <span className="occhiello-numero">05</span>
              MÉTODO DE TRABAJO
            </span>
            <h2 className="titolo-sezione" id="process-title">
              De Figma al navegador,
              <br />
              en cuatro pasos claros.
            </h2>
          </div>

          <div className="sezione-testa-dx">
            <p className="testo-lead">
              Un proceso predecible y transparente: diseño con tokens, componentes reutilizables, accesibilidad desde el inicio y commits atómicos.
            </p>
          </div>
        </div>

        {/* 4-Step Horizontal Cards (ol.passi adapted from pedagogiaparma.it) */}
        <ol className="passi-grid">
          {PROCESS_STEPS.map((step) => (
            <li className="passo-carta" key={step.number}>
              <div className="passo-top">
                <span className="passo-num">{step.number}</span>
                <span className="passo-tag">{step.deliverable}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>

        {/* Figma Simple Design System Accordion */}
        <div className="faq-wrap">
          <div className="faq-intro">
            <span className="occhiello">
              <span className="occhiello-numero">FAQ</span>
              PREGUNTAS FRECUENTES
            </span>
            <h3 className="titolo-grande">Cómo trabajo y qué aporto a un equipo</h3>
            <p className="mano faq-nota">Componentes adaptados desde Figma Simple Design System</p>
          </div>

          <div className="accordion-list">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div className={`accordion-item ${isOpen ? 'is-open' : ''}`} key={item.id}>
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    id={`trigger-${item.id}`}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                  >
                    <span className="accordion-tag">{item.tag}</span>
                    <span className="accordion-q">{item.question}</span>
                    <ChevronDown size={19} className="accordion-chevron" aria-hidden="true" />
                  </button>

                  <div
                    id={`panel-${item.id}`}
                    role="region"
                    aria-labelledby={`trigger-${item.id}`}
                    className="accordion-panel"
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                    <div className="scheda-link">
                      {item.highlights.map((chip) => (
                        <span key={chip}>{chip}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
