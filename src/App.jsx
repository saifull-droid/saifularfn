import React, { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { useReveal } from './utils/useReveal';
import Navbar from './components/Navbar';
import DigitalIdHero from './components/DigitalIdHero';
import EducationSection from './components/EducationSection';
import GameWorldStage from './components/GameWorldStage';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [lang, setLang] = useState('id');
  const [footerRef, footerVisible] = useReveal();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const text = PORTFOLIO_DATA.ui[lang];

  return (
    <div className="app-shell">
      <Navbar lang={lang} setLang={setLang} labels={text.nav} />

      <main>
        <DigitalIdHero
          profile={PORTFOLIO_DATA.profile}
          heroText={text.hero}
          about={PORTFOLIO_DATA.about}
          lang={lang}
        />

        <EducationSection
          eduText={text.education}
          eduData={PORTFOLIO_DATA.education}
          lang={lang}
        />

        <GameWorldStage worldText={text.world} />

        <AboutSection
          aboutText={text.about}
          aboutData={PORTFOLIO_DATA.about}
          lang={lang}
        />

        <ExperienceSection
          expText={text.experience}
          expData={PORTFOLIO_DATA.experience}
          lang={lang}
        />

        <ProjectsSection
          projectsText={text.projects}
          projectsData={PORTFOLIO_DATA.projects}
          lang={lang}
        />

        <CertificatesSection
          certText={text.certificates}
          certsData={PORTFOLIO_DATA.certificates}
          lang={lang}
        />

        <ContactSection
          contactText={text.contact}
          contactLinks={PORTFOLIO_DATA.contactLinks}
          lang={lang}
        />
      </main>

      <footer
        ref={footerRef}
        className={`site-footer reveal ${footerVisible ? 'is-visible' : ''}`}
      >
        <div className="footer-skyline-strip" aria-hidden="true" />
        <div className="footer-ground-trim" aria-hidden="true" />
        <div className="container footer-main">
          <div className="footer-brand-col">
            <img
              src="/images/game/ui/hud-logo-saifulzip.svg"
              alt="SAIFUL.ZIP"
              className="footer-logo"
            />
            <p className="footer-note">{text.footer.note}</p>
            <p className="footer-tagline">{text.footer.tagline}</p>
          </div>

          <div className="footer-links-col">
            <nav className="footer-nav" aria-label="Footer Navigation">
              <a href="#digital-id">{text.nav.idCard}</a>
              <a href="#education">{text.nav.education}</a>
              <a href="#world-stage">{text.nav.world}</a>
              <a href="#about">{text.nav.about}</a>
              <a href="#experience">{text.nav.experience}</a>
              <a href="#projects">{text.nav.projects}</a>
              <a href="#certificates">{text.nav.certificates}</a>
              <a href="#contact">{text.nav.contact}</a>
            </nav>

            <div className="footer-badge-row">
              <img
                src="/images/game/objects/obj-y2k-star.png"
                alt=""
                className="footer-star pixelated"
                aria-hidden="true"
              />
              <span className="footer-year-pill">SAIFUL.ZIP // {currentYear}</span>
              <a href="#digital-id" className="pixel-btn primary footer-top-btn">
                ↑ {text.contact.backToTop}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-copyright-bar">
          <div className="container">
            <p className="footer-copyright-text">
              © {currentYear} SAIFUL ARIFIN. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
