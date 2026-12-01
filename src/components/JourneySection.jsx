import { JOURNEY_ITEMS } from '../data/portfolioData';

export default function JourneySection() {
  return (
    <section className="content-section" id="journey">
      <h2 className="sawad-title section-heading">PARCOURS</h2>

      <div className="experience-list">
        {JOURNEY_ITEMS.map((item) => (
          <div className="experience-row" key={item.title}>
            <div className="experience-row__head">
              <h3>{item.title}</h3>
              <span className="row-arrow" aria-hidden="true">↗</span>
            </div>
            <p>{item.description}</p>
            <span className="experience-row__date mono">{item.meta}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
