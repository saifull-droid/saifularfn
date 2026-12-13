import React, { useState } from "react";
import { useReveal } from "../utils/useReveal";

export default function CertificatesSection({ certText, certsData, lang }) {
  const [sectionRef, visible] = useReveal();
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className={`cv-section certs-band reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{certText.eyebrow}</span>
            <h2 className="section-title">{certText.title}</h2>
          </div>
          <img
            src="/images/game/objects/obj-cd-player.png"
            alt=""
            style={{ width: "56px", height: "56px" }}
            className="pixelated"
            aria-hidden="true"
          />
        </div>

        {/* Text-only TOEIC Score (2026) Achievement */}
        <div className="toeic-banner stagger-item" style={{ "--stagger": 0 }}>
          <div>
            <div
              style={{
                fontFamily: "var(--font-pixel)",
                fontSize: "10.5px",
                color: "var(--navy)",
              }}
            >
              {certText.toeicBadge}
            </div>
            <h3
              style={{
                margin: "6px 0 4px",
                fontSize: "21px",
                color: "var(--ink)",
              }}
            >
              {certText.toeicTitle} (2026)
            </h3>
            <p
              style={{ margin: 0, fontSize: "14px", color: "var(--navy-deep)" }}
            >
              {certText.toeicNote}
            </p>
          </div>
          <div className="toeic-score-box">SCORE 690</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <h3
            style={{ margin: 0, fontSize: "18px", color: "var(--navy-deep)" }}
          >
            {certText.certsHeading}
          </h3>
          <span style={{ fontSize: "12.5px", color: "var(--slate)" }}>
            {certText.zoomHint}
          </span>
        </div>

        <div className="certs-grid">
          {certsData.map((cert, idx) => (
            <article
              key={cert.id}
              className="cert-card stagger-item"
              style={{ "--stagger": idx + 1 }}
            >
              <button
                type="button"
                className="cert-img-btn"
                onClick={() => setSelectedCert(cert)}
                aria-label={cert.title}
              >
                <img src={cert.image} alt={cert.title} loading="lazy" />
              </button>
              <div className="cert-meta">
                <h4>{cert.title}</h4>
                <p>
                  {cert.issuer} · <strong>{cert.date[lang]}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <strong style={{ display: "block" }}>
                  {selectedCert.title}
                </strong>
                <span style={{ fontSize: "12.5px", color: "var(--slate)" }}>
                  {selectedCert.date[lang]}
                </span>
              </div>
              <button
                type="button"
                className="pixel-btn primary"
                onClick={() => setSelectedCert(null)}
              >
                {lang === "id" ? "Tutup" : "Close"}
              </button>
            </div>
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="modal-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}
