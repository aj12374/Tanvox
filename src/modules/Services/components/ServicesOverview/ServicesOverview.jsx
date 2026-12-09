
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { SERVICES_DATA } from "../../data/servicesData";
import "./ServicesOverview.css";

export default function ServicesOverview() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealElements = section.querySelectorAll(
      ".tanvox-services-grid-reveal"
    );

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="tanvox-services-grid-section"
    >
      <div className="tanvox-services-grid-container">

        <div className="tanvox-services-grid-heading tanvox-services-grid-reveal">
          <span className="tanvox-services-grid-eyebrow">
            WHAT WE DO
          </span>

          <h2>Our Services</h2>

          <p>
            We build intelligent digital solutions that help businesses
            innovate, scale, and grow.
          </p>
        </div>

        <div className="tanvox-services-grid">
          {SERVICES_DATA.map((service, index) => (
            <article
              className="tanvox-service-card tanvox-services-grid-reveal"
              key={service.id}
              style={{
                "--reveal-delay": `${(index % 3) * 120}ms`,
              }}
            >
              <Link
                to={service.link}
                className="tanvox-service-card-link"
              >
                <div className="tanvox-service-card-image">
                  <img
                    src={service.image}
                    alt={service.alt || service.title}
                    loading="lazy"
                  />
                </div>

                <div className="tanvox-service-card-content">
                  <div className="tanvox-service-card-icon">
                    {service.icon}
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <ul>
                    {service.features?.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>

                  <span className="tanvox-service-card-arrow">
                    Explore service →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
