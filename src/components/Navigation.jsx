import "../styles/nav.css";
import config from "../config.js";

function Logo() {
  return (
    <logo-wrapper rootclassname="logoundefined">
      <div class="logo-container">
        <img
          loading="eager"
          decoding="async"
          alt="image"
          src="/grid_logo_2024-200h.png"
          fetchpriority="high"
          class="logo-image"
        />
      </div>
    </logo-wrapper>
  );
}

function NavLink({ text, path }) {
  return (
    <a href={path} key={text} class="hc-nav-link">
      <span>{text}</span>
    </a>
  );
}

export default function Navigation() {
  return (
    <navigation-wrapper class="navigation-wrapper">
      <div role="banner" class="navigation-container">
        <nav class="hc-nav">
          <div class="hc-nav-bar">
            <div class="hc-nav-left">
              <a href="/">
                <Logo />
              </a>
            </div>
            <div class="hc-nav-spacer" />
            <div class="hc-nav-right">
              {config.navigationLinks.map(NavLink)}
            </div>
          </div>
    		</nav>
      </div>
    </navigation-wrapper>
  );
}
