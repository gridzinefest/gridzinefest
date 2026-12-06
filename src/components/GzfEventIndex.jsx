import GzfCard from "../components/GzfCard.jsx";
import "../styles/gzf-event-index.css";

export default function GzfEventIndex({ events }) {
  return (
    <section class="gzf-event-index-container hc-dots">
      <div class="gzf-event-index hc-wrap">
        {events.map((event) => (
          <GzfCard key={event.year} {...event} />
        ))}
      </div>
    </section>
  )
}

