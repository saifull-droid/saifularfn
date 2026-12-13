import React from 'react';
import { useReveal } from '../utils/useReveal';

export default function AboutSection({ aboutText, aboutData, lang }) {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`cv-section about-band reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{aboutText.eyebrow}</span>
            <h2 className="section-title">{aboutText.title}</h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-lead-card stagger-item" style={{ '--stagger': 0 }}>
            <div>
              <div className="about-top-strip">
                <img
                  src="/images/game/objects/obj-info-sign.png"
                  alt=""
                  className="about-pixel-icon pixelated"
                  aria-hidden="true"
                />
                <div>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: 'var(--navy)' }}>
                    {aboutText.educationLabel}
                  </div>
                  <h3 style={{ margin: '4px 0 0', fontSize: '19px', color: 'var(--navy-deep)' }}>
                    Saiful Arifin
                  </h3>
                </div>
              </div>
              <p style={{ marginTop: '14px', fontSize: '15px', color: 'var(--navy-deep)' }}>
                {aboutText.educationText}
              </p>
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '11px',
                  color: 'var(--navy)',
                  marginBottom: '10px',
                }}
              >
                {aboutText.traitsLabel}
              </div>
              <div className="trait-list">
                {aboutData.traits[lang].map((trait) => (
                  <span key={trait} className="trait-chip">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-right-stack">
            <div className="y2k-panel stagger-item" style={{ '--stagger': 1 }}>
              <div className="y2k-panel-header">
                <strong style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px' }}>
                  {aboutText.interestsLabel}
                </strong>
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="chip-group">
                {aboutData.interests.map((item) => (
                  <span key={item} className="interest-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="y2k-panel stagger-item" style={{ '--stagger': 2 }}>
              <div className="y2k-panel-header">
                <strong style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px' }}>
                  {aboutText.skillsLabel}
                </strong>
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="chip-group">
                {aboutData.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
