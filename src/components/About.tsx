import { Link } from "react-router-dom";
import aboutPhoto from "../assets/home/about.jpg";
import Icon from "./MarketingIcon";
import MarketingLayout, { ContactSection } from "./MarketingLayout";
import { audiences } from "./marketingContent";
import "./About.css";

const values = [
  { name: "Integrity", icon: "document", description: "Every engagement is lawful, verified and documented." },
  { name: "Care", icon: "handshake", description: "There is a person behind every business brief. We listen to the obligation, the context and the deadline." },
  { name: "Precision", icon: "bank", description: "The right details, the right parties and clear records. Careful follow-through at each stage." },
];

export default function About() {
  return (
    <MarketingLayout>
      <section className="sf-about-hero sf-center">
        <div className="sf-wrap">
          <p className="sf-eyebrow">About Suprefax</p>
          <h1>
            Purpose-built support for Nigerian business. We align your{" "}
            <span>accounts <Icon name="bank" />,</span> coordinate your{" "}
            <span>transactions <Icon name="handshake" /></span> and turn obligations into documented{" "}
            <span>progress <Icon name="document" />.</span>
          </h1>
          <p className="sf-lead">Your business deserves the space to grow. We take care of the operational details that can stand in its way.</p>
        </div>
      </section>

      <div className="sf-wrap sf-audience-strip sf-center">
        <p>For the people moving Nigerian business forward</p>
        <div>
          {audiences.map(({ name }, index) => (
            <Link key={name} to={`/services#client-${index}`}>{name}</Link>
          ))}
        </div>
      </div>

      <section className="sf-section sf-bordered">
        <div className="sf-wrap sf-about-story">
          <div>
            <p className="sf-eyebrow">From complexity to clarity</p>
            <h2>Transform the way obligations get done.</h2>
            <p className="sf-lead">A bank, a vendor, an agency, a deadline. Each asks for something different. Suprefax brings those moving parts together through account coordination, transactional facilitation and document follow-through.</p>
            <p className="sf-lead">We focus on lawful business engagements, verify what is needed and keep the process on record. Less time chasing. More confidence in the next step.</p>
          </div>
          <img src={aboutPhoto} width="1156" height="864" loading="lazy" alt="Two business professionals shaking hands across a desk" />
        </div>
      </section>

      <section className="sf-section sf-tint">
        <div className="sf-wrap">
          <h2>The foundation beneath every step.</h2>
          <div className="sf-about-values">
            {values.map(({ name, icon, description }) => (
              <article className="sf-card" key={name}>
                <Icon name={icon} />
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </MarketingLayout>
  );
}
