
import ServicesHero from "../components/ServicesHero/ServicesHero";
import ServicesOverview from "../components/ServicesOverview/ServicesOverview";
import WhereToStart from "../components/WhereToStart/WhereToStart";
import ServicesCTA from "../components/ServicesCTA/ServicesCTA";

import "./Services.css";

function Services() {
  return (
    <main className="tanvox-services-page">

      <ServicesHero />

      <ServicesOverview />

      <WhereToStart />

      <ServicesCTA />

    </main>
  );
}

export default Services;
