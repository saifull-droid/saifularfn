import React, { useState } from 'react';

export default function Navbar({ lang, setLang, labels }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#digital-id', text: labels.idCard },
    { href: '#education', text: labels.education },
    { href: '#world-stage', text: labels.world },
    { href: '#about', text: labels.about },
    { href: '#experience', text: labels.experience },
    { href: '#projects', text: labels.projects },
    { href: '#certificates', text: labels.certificates },
    { href: '#contact', text: labels.contact },
  ];

  return (
    <header className="hud-nav">
      <div className="container">
        <div className="hud-nav-inner">
          <a href="#digital-id" className="hud-brand" aria-label="SAIFUL.ZIP Home">
            <img src="/images/game/ui/hud-logo-saifulzip.svg" alt="SAIFUL.ZIP Logo" />
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.text}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language Switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'id' ? 'active' : ''}`}
                onClick={() => setLang('id')}
              >
                ID
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </div>

        <nav className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.text}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
