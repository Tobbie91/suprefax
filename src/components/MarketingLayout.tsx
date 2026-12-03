import { type ReactNode, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Home.css";

const navigation = [["Home", "/"], ["Services", "/services"], ["About", "/about"], ["Contact", "/contact"]];

export function ContactSection() {
  return (
    <section className="sf-section sf-contact sf-center" id="contact">
      <div className="sf-wrap">
        <p className="sf-eyebrow">Your next step</p>
        <h2>Make room for what<br className="sf-desktop-break" /> your business does best.</h2>
        <p className="sf-lead">Tell us the obligation, the parties involved and your deadline.<br className="sf-desktop-break" /> We reply the same business day.</p>
        <Link className="sf-button sf-primary" to="/contact">Talk to Suprefax</Link>
      </div>
    </section>
  );
}

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className={pathname === "/" ? "sf-home sf-landing-page" : "sf-home"} id="home">
      <header className={pathname === "/contact" ? "sf-home-header sf-contact-header" : "sf-home-header"}>
        <div className="sf-wrap sf-header-row">
          <Link className="sf-brand" to="/">Suprefax</Link>
          {pathname === "/" && <span className="sf-mobile-tagline">Proudly Nigerian</span>}
          <nav aria-label="Main navigation">
            {navigation.map(([label, href]) =>
              <NavLink key={href} to={href} end>{label}</NavLink>
            )}
          </nav>
          <div className="sf-actions">
            <Link to="/login">Log in</Link>
            <Link className="sf-button sf-primary" to={pathname === "/contact" ? "#send-brief" : "/contact"}>Get support</Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="sf-footer">
        <div className="sf-wrap">
          <div className="sf-footer-grid">
            <div><Link className="sf-brand" to="/">Suprefax</Link><p>Operational support for the obligations that matter to your business.</p></div>
            <nav aria-label="Footer navigation">
              {navigation.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}
              <Link to="/login">Log in</Link>
            </nav>
            <div><p>Lagos, Nigeria</p><a href="mailto:hello@suprefax.com">hello@suprefax.com</a><p>Lawful engagements only.</p></div>
          </div>
          <p className="sf-footer-note">Suprefax · Nigerian business, supported.</p>
        </div>
      </footer>
    </div>
  );
}
