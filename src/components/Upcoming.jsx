import Countdown from "./Countdown.jsx";
import config from "../config.js";
import "../styles/upcoming.css";

export default function Upcoming() {
  const event = config.nextEvent;

  return (
    <section className="hc-dots upcoming">
      <div className="upcoming-inner hc-wrap">
        <div className="upcoming-copy">
          <span className="hc-kicker">
            {event.description}
          </span>
          <p className="hc-lede upcoming-lede">
            {event.notes}
          </p>
          <div className="hc-actions">
            <a
              href={event.action.link}
              target="_blank"
              rel="noreferrer noopener"
              className="hc-cta btn btn-primary"
            >
              <span>{event.action.text}</span>
            </a>
            <a
              href="https://www.instagram.com/gridzinefest"
              className="hc-ghost btn btn-outline"
            >
              <span>Grid's Instagram</span>
            </a>
          </div>
        </div>
        <Countdown />
      </div>
    </section>
  );
}
