
import { Link } from "react-router-dom";
import { startingPoints } from "../../data/servicesData";
import "./WhereToStart.css";

function WhereToStart() {
  return (
    <section className="tanvox-where-start">
      <div className="tanvox-where-start-container">

        <div className="tanvox-where-start-heading">
          <span>FIND YOUR DIRECTION</span>

          <h2>Where should you start?</h2>

          <p>
            Every business has different technology needs.
            Tell us where you are today and discover the
            right starting point.
          </p>
        </div>

        <div className="tanvox-where-start-list">
          {startingPoints.map((item) => (
            <Link
              to={item.link}
              className="tanvox-where-start-item"
              key={item.number}
            >
              <span className="tanvox-where-start-number">
                {item.number}
              </span>

              <span className="tanvox-where-start-content">
                <strong>{item.question}</strong>
                <small>{item.service}</small>
              </span>

              <span className="tanvox-where-start-arrow">
                ↗
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhereToStart;
