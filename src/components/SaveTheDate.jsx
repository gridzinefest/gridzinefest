import config from "../config.js";
import "../styles/save-the-date.css";

function Item(text, index) {
  return (
    <span key={text}>{text}</span>
  )
}

export default function SaveTheDate() {
  const event = config.nextEvent;
  const items = event.saveTheDateItems;
  const location = event.location;

  return (
    <section class="save-the-date">
      <div class="save-the-date-inner hc-wrap">
        <div aria-hidden="true" class="save-the-date-under"></div>
        <div class="save-the-date-card">
          <span class="save-the-date-kicker">
            Save the date
          </span>
          <span class="save-the-date-title">
            {items.map(Item)}
          </span>
          <span class="save-the-date-details">
            <span>Held at </span>
            <span class="hc-underline">{location.name}</span>
            <span> – {location.address}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
