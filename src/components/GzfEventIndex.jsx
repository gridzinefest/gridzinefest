import GzfCard from "../components/GzfCard.jsx";
import "../styles/gzf-event.css";

export default function GzfEventIndex({ events }) {
  return (
    <>
      <div className="gzf-header-container">
        <div className="gzf-header">
          <span className="hc-kicker sticker">10 years of</span>
          <h1>
            <div className="header-line">
              <div className="highlight">Past</div>
              <div>Grid</div>
            </div>
            <div className="header-line">
              <div>Zine</div>
              <div>Fests</div>
            </div>
          </h1>
        </div>
      </div>
      <section className="gzf-content-container hc-dots">
        <div className="index event-index hc-wrap">
          {events.map((event) => (
            <GzfCard key={event.year} {...event} />
          ))}
        </div>
      </section>
    </>
  )
}

