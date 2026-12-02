import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import business from "../assets/home/business.jpg";
import servicesPhoto from "../assets/home/services.jpg";
import Icon from "./MarketingIcon";
import MarketingLayout, { ContactSection } from "./MarketingLayout";
import { services } from "./marketingContent";
import "./Services.css";

const solutions = [
  {
    name: "Business owners",
    title: "Less chasing. More business.",
    description: "Supplier accounts, payments and renewals can take over your week. We coordinate the moving parts so you can stay focused on your business.",
    steps: ["Confirm account details", "Align the parties involved", "Collect completion records"],
  },
  {
    name: "Diaspora investors",
    title: "Closer to your business in Nigeria.",
    description: "Keep Nigerian business obligations moving, wherever you are. Get a local point of coordination and a clear record without travelling for every step.",
    steps: ["Confirm the local requirements", "Liaise with the right parties", "Share records and updates"],
  },
  {
    name: "Growing companies",
    title: "More moving parts. One clear process.",
    description: "Multiple branches, vendors and agencies bring more complexity. We help align accounts, documentation and deadlines across your business.",
    steps: ["Gather branch requirements", "Coordinate vendors and agencies", "Track outstanding documents"],
  },
  {
    name: "Professionals",
    title: "Details handled. Deadlines in sight.",
    description: "A deal or filing needs the right documents, the right parties and careful follow-through. We help you move from outstanding tasks to a documented outcome.",
    steps: ["Check the required documents", "Track deadlines and follow-ups", "Organise the final record"],
  },
];

export default function Services() {
  const { hash } = useLocation();
  const linkedSolution = solutions.findIndex((_, index) => hash === `#client-${index}`);
  const [openSolution, setOpenSolution] = useState<number | null>(linkedSolution < 0 ? 0 : linkedSolution);

  useEffect(() => {
    if (linkedSolution >= 0) setOpenSolution(linkedSolution);
  }, [linkedSolution]);

  return (
    <MarketingLayout>
      <section className="sf-section sf-tint">
        <div className="sf-wrap sf-split-hero">
          <div>
            <p className="sf-eyebrow">Suprefax services</p>
            <h1>Business support for every kind of ambition.</h1>
            <p className="sf-lead">From a supplier payment to a business renewal, get the coordination and follow-through your next obligation needs.</p>
            <Link className="sf-button sf-primary" to="/contact">Discuss your obligation</Link>
          </div>
          <figure className="sf-framed-photo">
            <img src={servicesPhoto} alt="Two business professionals reviewing a document together" width="1060" height="795" />
            <figcaption><span>Accounts aligned</span><span>Documents ready</span><span>Progress recorded</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="sf-section">
        <div className="sf-wrap">
          <p className="sf-eyebrow">Solutions by client type</p>
          <h2>Your world. Your support.</h2>
          <div className="sf-solutions">
            {solutions.map((solution, index) => {
              const expanded = openSolution === index;
              const buttonId = `solution-button-${index}`;
              const panelId = `solution-panel-${index}`;

              return (
                <div key={solution.name} id={`client-${index}`} className="sf-solution">
                  <h3>
                    <button id={buttonId} type="button" aria-expanded={expanded} aria-controls={panelId}
                      onClick={() => setOpenSolution(expanded ? null : index)}>
                      {solution.name}<span className="sf-chevron" aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
                    <div className="sf-audience-detail sf-solution-content">
                      <div>
                        <h4>{solution.title}</h4>
                        <p>{solution.description}</p>
                        <ul>{solution.steps.map((step) => <li key={step}>{step}</li>)}</ul>
                        <Link className="sf-button sf-primary" to="/contact">Talk to us</Link>
                      </div>
                      <figure>
                        <img loading="lazy" src={business} alt="A business owner at her desk" width="1000" height="632" />
                      </figure>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sf-section sf-tint">
        <div className="sf-wrap">
          <h2>Four ways we move things forward.</h2>
          <div className="sf-service-grid sf-services-grid">
            {services.map((service) => (
              <a key={service.icon} className="sf-card sf-service" href={`/#example-${service.icon}`}>
                <Icon name={service.icon} />
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span className="sf-text-link">See example</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </MarketingLayout>
  );
}
