import { useEffect, useState } from "react";
import config from "../config.js";
import "../styles/countdown.css";

const fmt = (number) => (number > 9 ? "" + number : "0" + number);
const computeRemaining = (datetime) => {
  const total = Math.floor((datetime - Date.now()) / 1000);
  if (total < 0) {
    return { days: fmt(0), hours: fmt(0), minutes: fmt(0), seconds: fmt(0) };
  } else {
    return {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60,
    };
  }
}

function Unit({ number, unit }) {
  return (
    <div key={unit} className="countdown-unit">
      <span className="countdown-unit-num">{fmt(number)}</span>
      <span className="countdown-unit-name">{unit}</span>
    </div>
  );
}

function Colon() {
  return (
    <span className="countdown-colon">:</span>
  );
}

export default function Countdown() {
  const { label, date, time } = config.nextEvent.countdown;
  const datetime = Date.parse(`${date}T${time}-06:00`);
  const [rem, setRem] = useState({ days: fmt(0), hours: fmt(0), minutes: fmt(0), seconds: fmt(0) });
  const tick = () => setRem(computeRemaining(datetime));

  useEffect(() => {
    if (datetime - Date.now() < 0) { return; }
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  });

  return (
    <div className="countdown-wrapper">
      <div className="hc-tape countdown-tape-a"></div>
      <div className="hc-tape-orange countdown-tape-b hc-tape"></div>
      <div className="countdown-frame">
        <div className="countdown-image-container">
          <img
            loading="eager"
            decoding="async"
            alt="image"
            src="/gzf-church-400h.jpg"
            className="countdown-image"
          />
        </div>
        <div className="countdown-container">
          <h4 className="countdown-header">
            {label}
          </h4>
          <div className="countdown-digits">
            <Unit number={rem.days} unit="days" />
            <Colon />
            <Unit number={rem.hours} unit="hrs" />
            <Colon />
            <Unit number={rem.minutes} unit="min" />
            <Colon />
            <Unit number={rem.seconds} unit="sec" />
          </div>
        </div>
      </div>
      <div className="countdown-sticker">
        <div
          data-motion-preset="pop-in"
          data-motion-trigger="in-view"
          data-motion-duration="0.6"
          data-motion-delay="0"
          data-motion-easing="back"
          data-motion-repeat="0"
          data-motion-repeat-type="loop"
          data-motion-in-view-once="true"
          data-motion-in-view-amount="0.3"
          data-motion-stagger="0"
          data-motion-distance="40"
          data-motion-scrub="0"
          data-motion-scroll-offset="pass"
        >
          <img
            loading="lazy"
            decoding="async"
            alt="image"
            src="/grid_logo_2024-200h.png"
            className="countdown-sticker-image"
          />
        </div>
      </div>
    </div>
  );
}
