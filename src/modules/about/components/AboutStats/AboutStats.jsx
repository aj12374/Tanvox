import { StatsBand } from '../../../../components/shared/StatsBand/StatsBand';
import { ABOUT_STATS } from '../../data/aboutData';
import './AboutStats.css';

export function AboutStats() {
  return (
    <section className="tanvox-about-about-stats-section-sm tanvox-about-about-stats-about-stats">
      <div className="tanvox-about-about-stats-container">
        <StatsBand items={ABOUT_STATS} />
      </div>
    </section>
  );
}
