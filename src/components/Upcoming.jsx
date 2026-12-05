import Countdown from "./Countdown.jsx";
import config from "../config.js";
import "../styles/upcoming.css";

export default function Upcoming() {
  const event = config.nextEvent;

  return (
    <section class="hc-dots upcoming">
      <div class="upcoming-inner hc-wrap">
        <div class="upcoming-copy">
          <span class="hc-kicker">
            {event.description}
          </span>
          <p class="hc-lede upcoming-lede">
            {event.notes}
          </p>
          <div class="hc-actions">
            <a
              href={event.action.link}
              target="_blank"
              rel="noreferrer noopener"
              class="hc-cta btn btn-primary"
            >
              <span>{event.action.text}</span>
            </a>
            <a
              href="https://www.instagram.com/gridzinefest"
              class="hc-ghost btn btn-outline"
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
