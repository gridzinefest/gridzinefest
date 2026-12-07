import GzfTablerCard from "../components/GzfTablerCard.jsx";
import tablers from "../tablers/2026.js";
import "../styles/gzf-event.css";

const organizers = tablers.data.filter((tabler) => tabler.organizer).sort((a, b) => (a.number < b.number) ? -1 : 1);
const saturday = tablers.data.filter((tabler) => tabler.table.endsWith("Sat")).sort((a, b) => (a.name < b.name) ? -1 : 1);
const sunday = tablers.data.filter((tabler) => tabler.table.endsWith("Sun")).sort((a, b) => (a.name < b.name) ? -1 : 1);

export default function GzfEvent({ year }) {
  return (
    <>
      <div className="gzf-header-container">
        <div className="gzf-header">
          <h1>
            <div className="header-line">
              <div>{year}</div>
              <div class="highlight">Grid</div>
            </div>
            <div className="header-line">
              <div className="highlight">Zine</div>
              <div className="highlight">Fest</div>
            </div>
          </h1>
        </div>
      </div>
      <div className="gzf-content-container hc-dots">
        <div className="hc-wrap">
          <details open>
            <summary>Organizers</summary>

            {year === "2027" && (
              <p className="hc-lede organizers-desc">
                If you need any help throughout the fest, keep your eye out for one of our organizers!
                They are all happy to help with anything you need. Some may be at their tables, others
                will be walking around to assist.
              </p>
            )}

            <section>
              <div className="index tabler-index">
                {organizers.map((tabler) => (
                  <GzfTablerCard key={tabler.organizer} {...tabler} name={tabler.organizer} />
                ))}
              </div>
            </section>
          </details>

          <details open>
            <summary>Sat, March 28th</summary>

            <section>
              <div className="index tabler-index">
                {saturday.map((tabler) => (
                  <GzfTablerCard key={tabler.name} {...tabler} />
                ))}
              </div>
            </section>
          </details>

          <details open>
            <summary>Sun, March 29th</summary>

            <section>
              <div className="index tabler-index">
                {sunday.map((tabler) => (
                  <GzfTablerCard key={tabler.name} {...tabler} />
                ))}
              </div>
            </section>
          </details>
          <div class="poster-container">
            <img
              className="gzf-card-image"
              loading="eager"
              decoding="async"
              src={`/posters/gzf-${year}.jpg`}
              alt={`grid zine event poster ${year}`}
            />
          </div>
        </div>
      </div>
    </>
  );
}
