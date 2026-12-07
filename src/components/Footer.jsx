import config from "../config.js";
import "../styles/footer.css";

function FooterLink({ text, path }) {
  return (
    <a
      href={path}
      key={text}
      className="hc-foot-link"
    >
      <span>{text}</span>
    </a>
  )
}

export default function Footer() {
  return (
    <footer-wrapper className="footer-wrapper">
      <div role="contentinfo" className="footer-container">
        <footer className="hc-foot">
          <div className="hc-foot-inner">
            <div className="hc-foot-top">
              <div className="hc-foot-left">
                <a
                  href="https://saltlakearts.org"
                  target="_blank"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="image"
                    src="/slac-logo-800x800-1-200h.webp"
                    className="footer-image"
                  />
                </a>
                <span className="hc-foot-note">
                  Grid Zine Fest is sponsored in part by the generous
                  support of Salt Lake City Arts Council
                </span>
              </div>
              <div className="hc-foot-links">
                {config.navigationLinks.map(FooterLink)}
              </div>
            </div>
            <p aria-hidden="true" className="hc-foot-mark">
              <span>GRID ZINE FEST</span>
            </p>
            <div className="hc-foot-bottom">
              <span className="hc-foot-legal">
                <span>© 2026 Grid Zine Fest</span>
              </span>
              <a
                href="https://www.instagram.com/gridzinefest"
                className="hc-foot-social"
              >
                <span>Instagram ↗</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </footer-wrapper>
  );
}
