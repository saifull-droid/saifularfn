import React from 'react';
import { useReveal } from '../utils/useReveal';

export default function EducationSection({ eduText, eduData, lang }) {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`cv-section edu-band reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{eduText.eyebrow}</span>
            <h2 className="section-title">{eduText.title}</h2>
            <p className="section-subtitle">{eduText.subtitle}</p>
          </div>
          <img
            src="/images/game/objects/obj-y2k-star.png"
            alt=""
            className="section-sticker pixelated"
            aria-hidden="true"
          />
        </div>

        <div className="edu-grid">
          {eduData.map((edu, idx) => (
            <article
              key={edu.institution}
              className={`edu-card stagger-item ${idx === 0 ? 'edu-primary' : 'edu-secondary'}`}
              style={{ '--stagger': idx }}
            >
              <div className="edu-folder-tab">
                <span className="project-num">0{idx + 1}</span>
                <span className="exp-period-pill">{edu.period[lang]}</span>
              </div>
              <div className="edu-card-body">
                <h3 style={{ margin: '0 0 6px', fontSize: '20px', color: 'var(--navy-deep)' }}>
                  {edu.institution}
                </h3>
                <p style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--navy)' }}>
                  {edu.program[lang]}
                </p>
                {edu.department && (
                  <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--slate)' }}>
                    {edu.department[lang]}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
