import contactPhoto from "../assets/home/contact.jpg";
import Icon from "./MarketingIcon";
import MarketingLayout from "./MarketingLayout";
import "./Contact.css";

const email = "hello@suprefax.com";
const subject = encodeURIComponent("Business support brief");
const body = encodeURIComponent("Hello Suprefax,\r\n\r\nBusiness obligation: \r\nParties involved: \r\nDeadline: \r\n\r\nThank you.");
const briefUrl = `mailto:${email}?subject=${subject}&body=${body}`;

const guidance = [
  { icon: "clock", title: "Same business day", description: "Our response time to your brief." },
  { icon: "mail", title: "A clear starting point", description: "Include the obligation, the parties and the deadline. Leave sensitive account details out of your first email." },
  { icon: "shield", title: "Lawful engagements only", description: "We verify the requirements before an engagement begins." },
];

export default function Contact() {
  return (
    <MarketingLayout>
      <section className="sf-section sf-tint">
        <div className="sf-wrap sf-split-hero">
          <div>
            <p className="sf-eyebrow">Contact Suprefax</p>
            <h1>Your next step starts with a conversation.</h1>
            <p className="sf-lead">Share your business obligation, the parties involved and your deadline. We will help you understand the way forward.</p>
            <div id="send-brief" className="sf-brief-actions">
              <a className="sf-button sf-primary" href={briefUrl}><Icon name="mail" />Send your brief</a>
              <a className="sf-text-link" href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
          <figure className="sf-framed-photo">
            <img src={contactPhoto} width="1076" height="805" alt="A business professional at her desk with a laptop and documents" />
          </figure>
        </div>
      </section>

      <section className="sf-section" aria-label="Emailing your brief">
        <div className="sf-wrap sf-contact-guidance">
          {guidance.map(({ icon, title, description }) => (
            <div key={title}>
              <Icon name={icon} />
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
