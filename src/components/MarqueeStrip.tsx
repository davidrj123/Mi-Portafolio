import { MARQUEE_ITEMS } from '../data/portfolioData';

export function MarqueeStrip() {
  const trackItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="nastro" aria-label="Principios y tecnologías frontend">
      <div className="nastro-traccia">
        {trackItems.map((label, idx) => (
          <span className="nastro-voce" key={`${label}-${idx}`} aria-hidden={idx >= MARQUEE_ITEMS.length}>
            <span>{label}</span>
            <i className="nastro-cerchio" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}
