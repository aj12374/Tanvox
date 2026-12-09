
import "./ServicesHero.css";

function ServicesHero() {
  return (
    <section className="tanvox-services-hero">
      <div className="tanvox-services-hero-container">
        <span className="tanvox-services-hero-label">
          WHAT WE DO
        </span>

        <h1>
          Everything you need to build,
          <span> secure and run </span>
          your software.
        </h1>

        <p>
          From intelligent AI solutions to enterprise software,
          cloud infrastructure and ongoing support, we help
          businesses build technology that moves them forward.
        </p>

        <a href="#services-overview"
           className="tanvox-services-hero-link">
          Explore Our Services
          <span>↗</span>
        </a>
      </div>

      <div className="tanvox-services-hero-decoration">
        <div className="tanvox-services-hero-circle circle-one" />
        <div className="tanvox-services-hero-circle circle-two" />
      </div>
    </section>
  );
}

export default ServicesHero;
