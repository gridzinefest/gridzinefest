import config from "../config.js";
import "../styles/footer.css";

function FooterLink({ text, path }) {
  return (
    <a
      href={path}
      key={text}
      class="hc-foot-link"
    >
      <span>{text}</span>
    </a>
  )
}

export default function Footer() {
  return (
    <footer-wrapper class="footer-wrapper">
      <div role="contentinfo" class="footer-container">
        <footer class="hc-foot">
          <div class="hc-foot-inner">
            <div class="hc-foot-top">
              <div class="hc-foot-left">
                <a
                  href="https://saltlakearts.org"
                  target="_blank"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="image"
                    src="/slac-logo-800x800-1-200h.webp"
                    class="footer-image"
                  />
                </a>
                <span class="hc-foot-note">
                  Grid Zine Fest is sponsored in part by the generous
                  support of Salt Lake City Arts Council
                </span>
              </div>
              <div class="hc-foot-links">
                {config.navigationLinks.map(FooterLink)}
              </div>
            </div>
            <p aria-hidden="true" class="hc-foot-mark">
              <span>GRID ZINE FEST</span>
            </p>
            <div class="hc-foot-bottom">
              <span class="hc-foot-legal">
                <span>© 2026 Grid Zine Fest</span>
              </span>
              <a
                href="https://www.instagram.com/gridzinefest"
                class="hc-foot-social"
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
