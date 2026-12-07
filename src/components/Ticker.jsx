import config from "../config.js";
import "../styles/ticker.css";

function TickerItem({ text }) {
  return (
    <>
      <span>{text}</span>
      <span>★</span>
    </>
  )
}

export default function Ticker() {
  const items = config.nextEvent.tickerItems;

  return (
    <section className="home-ticker-container">
      <div aria-hidden="true" className="home-ticker">
        <div className="home-ticker-track">
          <span>★</span>
          {items.map((text) => <TickerItem key={text} text={text} />)}
          {items.map((text) => <TickerItem key={text + "1"} text={text}/>)}
        </div>
      </div>
    </section>
  );
}
