import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import hero from "../assets/home/hero-clean.jpg";
import business from "../assets/home/business.jpg";
import records from "../assets/home/records.jpg";
import MarketingLayout, { ContactSection } from "./MarketingLayout";
import Icon from "./MarketingIcon";
import { audiences, services } from "./marketingContent";

function scrollExamples(container: HTMLDivElement | null, direction: number) {
  const card = container?.firstElementChild;
  if (!container || !card) return;
  const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(container).columnGap);
  const max = container.scrollWidth - container.clientWidth;
  const next = container.scrollLeft + direction * step;
  const atEnd = container.scrollLeft >= max - 2;
  const atStart = container.scrollLeft <= 2;
  container.scrollTo({ left: direction > 0 && atEnd ? 0 : direction < 0 && atStart ? max : next });
}

export default function Home() {
  const [audienceIndex, setAudienceIndex] = useState(0);
  const [examplesPaused, setExamplesPaused] = useState(false);
  const heroArt = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLDivElement>(null);
  const audience = audiences[audienceIndex];

  function selectAdjacentAudience(direction: number) {
    setAudienceIndex((index) => (index + direction + audiences.length) % audiences.length);
  }

  useEffect(() => {
    const art = heroArt.current;
    if (!art || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      art.classList.toggle("sf-hero-art-visible", entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(art);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (examplesPaused) return;

    const manualOnly = window.matchMedia("(max-width: 760px), (pointer: coarse), (prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      const track = cards.current;
      if (!track || document.hidden || manualOnly.matches || track.matches(":hover, :focus-within")) return;
      const { top, bottom } = track.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) scrollExamples(track, 1);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [examplesPaused]);

  return (
    <MarketingLayout>
      <section className="sf-hero">
        <div className="sf-wrap sf-center sf-hero-copy">
          <Link className="sf-intro" to="/about"><strong>Meet Suprefax</strong> <span>A clearer way to get business done</span></Link>
          <h1>The support your<br className="sf-desktop-break" /> business deserves.</h1>
          <p>Align your accounts. Complete your transactions.<br className="sf-desktop-break" /> Move your Nigerian business forward with Suprefax.</p>
          <div className="sf-actions sf-center-actions">
            <Link className="sf-button" to="/services">Explore services</Link>
            <Link className="sf-button sf-primary" to="/contact">Get support</Link>
          </div>
        </div>
        <div className="sf-hero-art" ref={heroArt}>
          <img className="sf-hero-image" src={hero} width="1920" height="640" alt="Two business professionals working together beside illustrations of accounts, documents and transactions" />
          <ul className="sf-hero-statuses" aria-label="Business support outcomes">
            <li><Icon name="bank" />Accounts aligned</li>
            <li><Icon name="document" />Documents ready</li>
            <li><Icon name="receipt" />Progress recorded</li>
          </ul>
        </div>
      </section>

      <div className="sf-wrap sf-audience-strip sf-center">
        <p>For the people moving Nigerian business forward</p>
        <div>{audiences.map(({ name }, index) => <a key={name} href="#solutions" onClick={() => setAudienceIndex(index)}>{name}</a>)}</div>
      </div>

      <section id="services" className="sf-section sf-tint">
        <div className="sf-wrap">
          <div className="sf-center sf-section-intro">
            <p className="sf-eyebrow">Built around your obligations</p>
            <h2>Built for business<br className="sf-desktop-break" /> progress.</h2>
            <p>A partner for the accounts, transactions and processes that keep your business moving.</p>
          </div>
          <div className="sf-service-grid">
            {services.map((service) => <a className="sf-card sf-service" key={service.icon} href={`#example-${service.icon}`}>
              <Icon name={service.icon} />
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <span className="sf-text-link sf-card-arrow" aria-hidden="true">→</span>
              <span className="sf-visually-hidden">See example</span>
            </a>)}
          </div>
        </div>
      </section>

      <section id="about" className="sf-section sf-center">
        <div className="sf-wrap">
          <div className="sf-section-intro">
            <p className="sf-eyebrow">Connected coordination</p>
            <h2>All the moving parts.<br />One point of support.</h2>
            <p>Suprefax brings banks, vendors, agencies, accounts, documents and records together around your business obligation.</p>
          </div>
          <div className="sf-diagram" role="group" aria-label="Suprefax coordinates banks, vendors and agencies alongside accounts, documents and records">
            <div className="sf-nodes sf-nodes-left">{[["bank", "Banks"], ["people", "Vendors"], ["building", "Agencies"]].map(([icon, label]) => <div key={label}><Icon name={icon} />{label}</div>)}</div>
            <div className="sf-hub"><strong>Suprefax</strong><span>Coordination</span></div>
            <div className="sf-nodes sf-nodes-right">{[["receipt", "Accounts"], ["document", "Documents"], ["folder", "Records"]].map(([icon, label]) => <div key={label}><Icon name={icon} />{label}</div>)}</div>
          </div>
          <a className="sf-text-link" href="#solutions">Explore our support</a>
        </div>
      </section>

      <section id="solutions" className="sf-section sf-bordered">
        <div className="sf-wrap">
          <p className="sf-eyebrow">Support for your world</p>
          <div className="sf-section-heading">
            <h2>Solutions for {audience.name.toLowerCase()}.</h2>
            <div className="sf-controls">
              <button type="button" aria-label="Previous audience" onClick={() => selectAdjacentAudience(-1)}>←</button>
              <button type="button" aria-label="Next audience" onClick={() => selectAdjacentAudience(1)}>→</button>
            </div>
          </div>
          <div className="sf-audience-buttons" role="group" aria-label="Choose an audience">
            {audiences.map(({ name }, index) => <button key={name} type="button" aria-pressed={index === audienceIndex} onClick={() => setAudienceIndex(index)}>{name}</button>)}
          </div>
          <div className="sf-audience-detail" aria-live="polite">
            <div>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
              <Link className="sf-text-link" to="/contact">Find your support</Link>
            </div>
            <figure>
              <img loading="lazy" src={business} alt="A business owner at her desk" />
              <figcaption><span>Business brief</span><strong>{audience.brief}</strong></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sf-section sf-tint">
        <div className="sf-wrap">
          <div className="sf-section-heading">
            <h2>Everyday obligations.<br />Extraordinary follow-through.</h2>
            <div className="sf-controls">
              <button type="button" className="sf-carousel-toggle" onClick={() => setExamplesPaused((paused) => !paused)}>
                {examplesPaused ? "Play" : "Pause"}
              </button>
              <button type="button" aria-label="Previous service example" onClick={() => scrollExamples(cards.current, -1)}>←</button>
              <button type="button" aria-label="Next service example" onClick={() => scrollExamples(cards.current, 1)}>→</button>
            </div>
          </div>
          <p className="sf-lead">Practical support across the tasks your business depends on.</p>
          <div className="sf-examples" ref={cards}>
            {services.map((service) => <article id={`example-${service.icon}`} className="sf-card" key={service.icon}>
              <div className="sf-icon-panel"><Icon name={service.icon} /></div>
              <p className="sf-eyebrow">{service.name}</p>
              <h3>{service.example}</h3>
              <p>{service.tasks}</p>
              <Link className="sf-text-link" to="/contact">Get support<span className="sf-visually-hidden"> for {service.example.toLowerCase()}</span></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="sf-section">
        <div className="sf-wrap">
          <div className="sf-center sf-section-intro"><h2>Real obligations. Clear outcomes.</h2></div>
          <div className="sf-outcomes">
            <article><p>The people behind the progress</p><h3>100+</h3><p>Individuals served</p></article>
            <article><p>A response you can plan around</p><h3>Same<br />business day.</h3><p>Our response time to your brief</p></article>
            <article><p>The foundation of every engagement</p><h3>Lawful.<br />Verified.<br />Documented.</h3></article>
          </div>
          <div className="sf-completion">
            <img loading="lazy" src={records} alt="A business document being signed" />
            <div className="sf-tint">
              <p className="sf-eyebrow">What completion means</p>
              <h3>A record you can rely on.</h3>
              <ul>
                <li>The right parties coordinated</li>
                <li>Required documents organised</li>
                <li>Completion records shared with you</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </MarketingLayout>
  );
}
