
import { Link } from "react-router-dom";
import "./ServicesCTA.css";

function ServicesCTA() {
  return (
    <section className="tanvox-services-cta">
      <div className="tanvox-services-cta-container">

        <span className="tanvox-services-cta-label">
          LET'S BUILD SOMETHING
        </span>

        <h2>Not sure what you need?</h2>

        <p>
          Tell us about your project and we will point
          you to the right starting place.
        </p>

        <Link
          to="/get-quote"
          className="tanvox-services-cta-button"
        >
          Get a Quote
          <span>↗</span>
        </Link>

      </div>
    </section>
  );
}

export default ServicesCTA;
