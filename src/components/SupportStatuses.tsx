import { useEffect, useRef } from "react";
import Icon from "./MarketingIcon";
import "./SupportStatuses.css";

export default function SupportStatuses() {
  const statuses = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = statuses.current;
    if (!list) return;
    if (!("IntersectionObserver" in window)) {
      list.classList.add("sf-statuses-visible");
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      list.classList.toggle("sf-statuses-visible", entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={statuses} className="sf-status-display">
      <ul className="sf-hero-statuses" aria-label="Business support outcomes">
        <li><Icon name="bank" />Accounts aligned<span aria-hidden="true">✓</span></li>
        <li><Icon name="document" />Documents ready<span aria-hidden="true">✓</span></li>
        <li><Icon name="receipt" />Progress recorded<span aria-hidden="true">✓</span></li>
      </ul>
    </div>
  );
}
