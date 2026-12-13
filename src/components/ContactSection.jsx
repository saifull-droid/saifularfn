import React from 'react';
import { useReveal } from '../utils/useReveal';

function PlatformIcon({ type }) {
  if (type === 'email') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  if (type === 'linkedin') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <line x1="8" y1="11" x2="8" y2="16.5" />
        <circle cx="8" cy="7.5" r="0.9" fill="currentColor" />
        <path d="M12 16.5V11m0 2c0-1.4 1-2.2 2.2-2.2S16.5 11.6 16.5 13v3.5" />
      </svg>
    );
  }
  if (type === 'github') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-4.5 1.4-4.5-2.3-6-2.8m12 5.6v-3.5a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.7 5.4 3 5.4 3a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4 9.6c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3v3.5" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export default function ContactSection({ contactText, contactLinks, lang }) {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`cv-section contact-band reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{contactText.eyebrow}</span>
            <h2 className="section-title">{contactText.title}</h2>
            <p className="section-subtitle">{contactText.subtitle}</p>
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-hub-card stagger-item" style={{ '--stagger': 0 }}>
            <div className="y2k-panel-header">
              <strong style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px' }}>
                {contactText.cardTag}
              </strong>
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="contact-hub-body">
              <img
                src="/images/game/objects/obj-flip-phone.png"
                alt="Y2K Flip Phone"
                className="contact-phone-img pixelated"
              />
              <div>
                <p style={{ margin: '0 0 14px', fontSize: '14.5px', color: 'var(--navy)' }}>
                  {contactText.cardNote}
                </p>
                <a href="#digital-id" className="pixel-btn primary">
                  ↑ {contactText.backToTop}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-links-grid">
            {contactLinks.map((item, idx) => (
              <a
                key={item.key}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`contact-link-card contact-${item.key} stagger-item`}
                style={{ '--stagger': idx + 1 }}
                aria-label={`${item.label[lang]}: ${item.display}`}
              >
                <div className="contact-card-top">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <PlatformIcon type={item.key} />
                  </span>
                  <span className="contact-action-arrow" aria-hidden="true">
                    {item.external ? '↗' : '✉'}
                  </span>
                </div>
                <div className="contact-link-label">{item.label[lang]}</div>
                <div className="contact-link-value">{item.display}</div>
                <div className="contact-link-hint">
                  {item.external ? contactText.openHint : contactText.emailHint}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
