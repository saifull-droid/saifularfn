import React, { useState } from 'react';
import { useReveal } from '../utils/useReveal';

export default function ExperienceSection({ expText, expData, lang }) {
  const [sectionRef, visible] = useReveal();
  const [activeDivision, setActiveDivision] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const intern = expData.internship;
  const org = expData.organization;
  const currentDiv = intern.divisions[activeDivision];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`cv-section exp-band reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{expText.eyebrow}</span>
            <h2 className="section-title">{expText.title}</h2>
          </div>
        </div>

        <div className="exp-grid">
          {/* PT Mega Data Perkasa */}
          <div className="y2k-panel stagger-item" style={{ '--stagger': 0 }}>
            <div className="y2k-panel-header">
              <strong style={{ fontFamily: 'var(--font-pixel)', fontSize: '11.5px' }}>
                {expText.internshipHeading}
              </strong>
              <span className="exp-period-pill">{intern.period[lang]}</span>
            </div>

            <div className="exp-company-head">
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '21px', color: 'var(--navy-deep)' }}>
                  {intern.company}
                </h3>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--slate)' }}>
                  {intern.role[lang]} · {intern.location}
                </div>
              </div>
              <img
                src="/images/game/objects/obj-digital-camera.png"
                alt=""
                style={{ width: '48px', height: '48px' }}
                className="pixelated"
                aria-hidden="true"
              />
            </div>

            <div className="focus-callout">{expText.focusNote}</div>

            <div
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '11px',
                color: 'var(--navy)',
                marginBottom: '8px',
              }}
            >
              {expText.divisionsLabel}
            </div>

            <div className="division-tabs" role="tablist" aria-label={expText.divisionsLabel}>
              {intern.divisions.map((div, idx) => (
                <button
                  key={div.code}
                  type="button"
                  role="tab"
                  aria-selected={activeDivision === idx}
                  className={`div-tab ${activeDivision === idx ? 'active' : ''}`}
                  onClick={() => setActiveDivision(idx)}
                >
                  {div.primary && <span className="div-primary-dot" aria-hidden="true" />}
                  {div.code}
                </button>
              ))}
            </div>

            <div key={currentDiv.code} className="division-detail-box" role="tabpanel">
              <strong style={{ display: 'block', marginBottom: '6px', color: 'var(--navy-deep)' }}>
                {currentDiv.name[lang]}
              </strong>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--navy)' }}>
                {currentDiv.description[lang]}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '13px', color: 'var(--navy-deep)' }}>
                  {expText.galleryLabel}
                </strong>
                <span style={{ fontSize: '12px', color: 'var(--slate)' }}>{expText.galleryHint}</span>
              </div>
              <div className="internship-gallery">
                {intern.photos.map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    className="gallery-thumb"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={photo.label[lang]}
                  >
                    <img src={photo.src} alt={photo.label[lang]} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Organization: IPNU Ranting Jontro */}
          <div className="org-card stagger-item" style={{ '--stagger': 1 }}>
            <div className="y2k-panel-header">
              <strong style={{ fontFamily: 'var(--font-pixel)', fontSize: '11.5px' }}>
                {expText.orgHeading}
              </strong>
              <span className="exp-period-pill">{org.period}</span>
            </div>

            <h3 style={{ margin: '0 0 6px', fontSize: '20px', color: 'var(--navy-deep)' }}>
              {org.name}
            </h3>
            <div
              style={{
                display: 'inline-block',
                background: 'var(--baby-blue)',
                border: '1.5px solid var(--ink)',
                borderRadius: '9999px',
                padding: '3px 12px',
                fontSize: '12.5px',
                fontWeight: 700,
                marginBottom: '14px',
              }}
            >
              {org.role[lang]}
            </div>
            <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--navy)' }}>
              {org.description[lang]}
            </p>
          </div>
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.label[lang]}
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <strong>{selectedPhoto.label[lang]}</strong>
              <button
                type="button"
                className="pixel-btn primary"
                onClick={() => setSelectedPhoto(null)}
              >
                {lang === 'id' ? 'Tutup' : 'Close'}
              </button>
            </div>
            <img src={selectedPhoto.src} alt={selectedPhoto.label[lang]} className="modal-img" />
          </div>
        </div>
      )}
    </section>
  );
}
