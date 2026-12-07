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
    <section className="save-the-date">
      <div className="save-the-date-inner hc-wrap">
        <div aria-hidden="true" className="save-the-date-under"></div>
        <div className="save-the-date-card">
          <span className="save-the-date-kicker">
            Save the date
          </span>
          <span className="save-the-date-title">
            {items.map(Item)}
          </span>
          <span className="save-the-date-details">
            <span>Held at </span>
            <span className="hc-underline">{location.name}</span>
            <span> – {location.address}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
