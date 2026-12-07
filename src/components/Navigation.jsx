import { useState } from "react";
import "../styles/nav.css";
import config from "../config.js";

function Logo() {
  return (
    <logo-wrapper rootclassname="logoundefined">
      <div className="logo-container">
        <img
          loading="eager"
          decoding="async"
          alt="image"
          src="/grid_logo_2024-200h.png"
          fetchPriority="high"
          className="logo-image"
        />
      </div>
    </logo-wrapper>
  );
}

function EventNav({ isOpen, close }) {
  if (!isOpen) {
    return <></>;
  }
  return (
    <nav
      className="sub-nav"
      onMouseLeave={close}
    >
      {config.eventNavigationLinks.map((link) => (
        <NavLink key={link.text} {...link} />
      ))}
    </nav>
  )
}

function NavLink({ text, path }) {
  return (
    <a
      href={path}
      className="hc-nav-link"
    >
      <span>{text}</span>
    </a>
  )
}

export default function Navigation() {
  const [subNav, setSubNav] = useState(false);

  const openSubNav = () => setSubNav(true);
  const closeSubNav = () => setSubNav(false);

  return (
    <navigation-wrapper className="navigation-wrapper">
      <div role="banner" className="navigation-container">
        <nav className="hc-nav">
          <div className="hc-nav-bar">
            <div className="hc-nav-left">
              <a href="/">
                <Logo />
              </a>
            </div>
            <div className="hc-nav-spacer"></div>
            <div className="hc-nav-right">
              <NavLink text="Home" path="/" />
              <NavLink text="About" path="/about" />
              <div className="sub-nav-container" onMouseEnter={openSubNav}>
                <NavLink text="Events" path="/events" />
                <EventNav isOpen={subNav} close={closeSubNav} />
              </div>
            </div>
          </div>
    		</nav>
      </div>
    </navigation-wrapper>
  );
}
