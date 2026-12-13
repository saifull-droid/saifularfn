import React, { useEffect, useRef, useState } from "react";
import { usePointerTilt } from "../utils/usePointerTilt";

function QrPlaceholderSvg() {
  // Deterministic 21x21 QR-style vector matrix (clean Y2K portfolio pass emblem)
  const size = 21;
  const cells = [];
  const inFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (inFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const core = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (border || core) cells.push([c, r]);
      } else if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) cells.push([c, r]);
      } else {
        const hash = (r * 17 + c * 31 + r * c) % 7;
        if (hash === 0 || hash === 2 || hash === 5) {
          cells.push([c, r]);
        }
      }
    }
  }

  return (
    <svg
      viewBox="0 0 21 21"
      className="id-back-qr-svg"
      role="img"
      aria-label="QR Code Portfolio Placeholder"
      shapeRendering="crispEdges"
    >
      <rect width="21" height="21" fill="#FFFFFF" />
      {cells.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill="#11131A"
        />
      ))}
    </svg>
  );
}

export default function DigitalIdHero({ profile, heroText, about, lang }) {
  const [showQuickModal, setShowQuickModal] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isTilting, setIsTilting] = useState(false);
  const flipperRef = useRef(null);
  const flipTimerRef = useRef(null);
  const flipRaf1Ref = useRef(null);
  const flipRaf2Ref = useRef(null);
  const tiltResetTimerRef = useRef(null);
  const { ref: cardRef, boundsRef, tiltHandlers } = usePointerTilt(3.2);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setIntroDone(true);
      return;
    }

    const fallbackTimer = window.setTimeout(() => {
      setIntroDone(true);
    }, 2050);

    return () => {
      window.clearTimeout(fallbackTimer);
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      if (flipRaf1Ref.current) cancelAnimationFrame(flipRaf1Ref.current);
      if (flipRaf2Ref.current) cancelAnimationFrame(flipRaf2Ref.current);
      if (tiltResetTimerRef.current) window.clearTimeout(tiltResetTimerRef.current);
    };
  }, []);

  const scheduleFlipEnd = (durationMs = 760) => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    flipTimerRef.current = window.setTimeout(() => {
      setIsFlipping(false);
    }, durationMs);
  };

  const handleCardToggle = () => {
    if (!introDone) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setIsFlipped((prev) => !prev);
      return;
    }

    if (isFlipping) {
      setIsFlipped((prev) => !prev);
      scheduleFlipEnd(760);
      return;
    }

    if (flipRaf1Ref.current) cancelAnimationFrame(flipRaf1Ref.current);
    if (flipRaf2Ref.current) cancelAnimationFrame(flipRaf2Ref.current);
    setIsFlipping(true);
    flipRaf1Ref.current = requestAnimationFrame(() => {
      flipRaf2Ref.current = requestAnimationFrame(() => {
        setIsFlipped((prev) => !prev);
        scheduleFlipEnd(760);
      });
    });
  };

  const handlePerspectivePointerEnter = (e) => {
    if (!introDone) return;
    if (e.pointerType && e.pointerType !== "mouse") return;
    if (tiltResetTimerRef.current) {
      window.clearTimeout(tiltResetTimerRef.current);
      tiltResetTimerRef.current = null;
    }
    setIsTilting(true);
  };

  const handlePerspectivePointerMove = (e) => {
    if (!introDone) return;
    if (e.pointerType && e.pointerType !== "mouse") return;
    if (!isTilting) {
      if (tiltResetTimerRef.current) {
        window.clearTimeout(tiltResetTimerRef.current);
        tiltResetTimerRef.current = null;
      }
      setIsTilting(true);
    }
    tiltHandlers.onPointerMove(e);
  };

  const handlePerspectivePointerLeave = (e) => {
    tiltHandlers.onPointerLeave(e);
    if (tiltResetTimerRef.current) window.clearTimeout(tiltResetTimerRef.current);
    tiltResetTimerRef.current = window.setTimeout(() => {
      setIsTilting(false);
    }, 240);
  };

  const handleCardKeyDown = (e) => {
    if (!introDone) return;
    if (e.key === "Enter" || e.key === " " || e.code === "Space") {
      e.preventDefault();
      e.stopPropagation();
      handleCardToggle();
    }
  };

  return (
    <section id="digital-id" className="hero-sky">
      {/* Subtle Y2K pixel sparkle accents */}
      <img
        src="/images/game/objects/obj-y2k-star.png"
        alt=""
        className="hero-deco-star hero-deco-left pixelated"
        aria-hidden="true"
      />
      <img
        src="/images/game/objects/obj-y2k-star.png"
        alt=""
        className="hero-deco-star hero-deco-right pixelated"
        aria-hidden="true"
      />
      <div className="container hero-layout">
        <div
          className={`id-card-entrance ${introDone ? "is-done" : ""}`}
          onAnimationEnd={(e) => {
            if (e.animationName === "idGlassEntrance") {
              setIntroDone(true);
            }
          }}
        >
          <div
            ref={boundsRef}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              lang === "id"
                ? "Kartu Identitas Digital Saiful Arifin — klik atau tekan Enter untuk membalik kartu"
                : "Saiful Arifin Digital Identification Card — click or press Enter to flip card"
            }
            className={`id-card-perspective ${
              introDone ? "is-ready" : "is-intro"
            }`}
            onPointerEnter={
              introDone ? handlePerspectivePointerEnter : undefined
            }
            onPointerMove={
              introDone ? handlePerspectivePointerMove : undefined
            }
            onPointerLeave={
              introDone ? handlePerspectivePointerLeave : undefined
            }
            onPointerCancel={
              introDone ? handlePerspectivePointerLeave : undefined
            }
            onClick={handleCardToggle}
            onKeyDown={handleCardKeyDown}
          >
            <div
              ref={cardRef}
              className={`id-card-interactive ${
                isTilting || isFlipping ? "is-tilting" : ""
              } ${isFlipping ? "is-flipping" : ""}`}
            >
              <div
                ref={flipperRef}
                className={`id-card-flipper ${
                  isFlipping ? "is-flipping" : ""
                } ${isFlipped ? "is-flipped" : ""}`}
                onTransitionEnd={(e) => {
                  if (
                    e.target === flipperRef.current &&
                    e.propertyName === "transform"
                  ) {
                    if (flipTimerRef.current) {
                      window.clearTimeout(flipTimerRef.current);
                    }
                    setIsFlipping(false);
                  }
                }}
              >
                {/* FRONT FACE — Preserved Original Design */}
                <article
                  className="id-card id-card-face id-card-front"
                  aria-hidden={isFlipped}
                >
                  <div className="id-card-fx-clip" aria-hidden="true">
                    <div className="id-card-glass-veil" />
                    <div className="id-card-sweep" />
                    <div className="id-card-laminate" />
                    <div className="id-card-chrome" />
                    <div className="id-card-holo" />
                  </div>
                  <div className="id-card-header">
                    <div className="id-brand-badge">
                      <div className="id-brand-oval" aria-hidden="true" />
                      <div className="id-brand-text">
                        SAIFUL<span>.ZIP</span>
                      </div>
                    </div>

                    <div className="id-meta-head">
                      <div className="id-meta-title">{heroText.badge}</div>
                      <div className="id-meta-serial">
                        NO. <span>{profile.serialNo}</span> &gt;
                      </div>
                    </div>
                  </div>

                  <div className="id-card-body">
                    <div className="id-photo-col">
                      <div className="id-photo-frame">
                        <img src={profile.photo} alt={profile.name} />
                      </div>
                      <p className="id-photo-caption">{heroText.caption}</p>
                    </div>

                    <div className="id-fields">
                      {heroText.fields.map((field) => (
                        <div key={field.label} className="id-field-row">
                          <span className="id-field-label">{field.label}</span>
                          <span className="id-field-value">{field.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                {/* BACK FACE — Double-Sided Digital Identity Card */}
                <div
                  className="id-card id-card-face id-card-back"
                  aria-hidden={!isFlipped}
                >
                  <div className="id-card-fx-clip" aria-hidden="true">
                    <div className="id-card-laminate" />
                    <div className="id-card-chrome" />
                    <div className="id-card-holo" />
                  </div>

                  {/* Subtle Circuit & Holographic Traces */}
                  <svg
                    className="id-back-circuits"
                    viewBox="0 0 740 420"
                    fill="none"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <path
                      d="M24 96 H120 L146 122 H214 M526 78 H620 L648 106 H716 M24 334 H116 L142 308 H228 M512 318 H618 L644 344 H716"
                      stroke="#6EB5FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M54 396 V346 L84 316 M686 24 V74 L656 104"
                      stroke="#22D3EE"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="214"
                      cy="122"
                      r="4"
                      fill="#E2FF4A"
                      stroke="#11131A"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="526"
                      cy="78"
                      r="4"
                      fill="#22D3EE"
                      stroke="#11131A"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="228"
                      cy="308"
                      r="4"
                      fill="#6EB5FF"
                      stroke="#11131A"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="512"
                      cy="318"
                      r="4"
                      fill="#E2FF4A"
                      stroke="#11131A"
                      strokeWidth="1.5"
                    />
                  </svg>

                  <div className="id-back-chrome-strip" aria-hidden="true" />

                  <div className="id-back-inner">
                    <div className="id-back-top">
                      <div className="id-brand-badge">
                        <div className="id-brand-oval" aria-hidden="true" />
                        <div className="id-brand-text">
                          SAIFUL<span>.ZIP</span>
                        </div>
                      </div>

                      <div className="id-back-chip-group">
                        <span className="id-back-holo-seal">PASS</span>
                        <span className="id-back-serial">ID: SA-2026-001</span>
                      </div>
                    </div>

                    <div className="id-back-center">
                      <div className="id-back-info">
                        <div className="id-back-kicker">
                          DIGITAL IDENTITY CARD
                        </div>
                        <div className="id-back-dept">
                          TELECOMMUNICATION ENGINEERING
                        </div>
                        <div className="id-back-divider" />
                        <div className="id-back-meta-row"></div>
                      </div>
                    </div>

                    <div className="id-back-bottom">
                      <span>POLITEKNIK NEGERI SEMARANG</span>
                      <span>VERIFIED DIGITAL CV PASS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Lime-Yellow Circular Action Buttons matching reference */}
        <div className="id-action-circles">
          <div className="id-circle-group">
            <a
              href="#world-stage"
              className="id-circle-btn"
              title={heroText.actions.enterWorld}
              aria-label={heroText.actions.enterWorld}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </a>
            <span className="id-circle-label">
              {heroText.actions.enterWorld}
            </span>
          </div>

          <div className="id-circle-group">
            <a
              href="#education"
              className="id-circle-btn"
              title={heroText.actions.viewCv}
              aria-label={heroText.actions.viewCv}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
              >
                <path d="M3 6h6l2 2h10v11H3z" strokeLinejoin="round" />
                <line x1="7" y1="13" x2="17" y2="13" />
              </svg>
            </a>
            <span className="id-circle-label">{heroText.actions.viewCv}</span>
          </div>

          <div className="id-circle-group">
            <button
              type="button"
              className="id-circle-btn"
              onClick={() => setShowQuickModal(true)}
              title={heroText.actions.quickOverview}
              aria-label={heroText.actions.quickOverview}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
              >
                <circle cx="12" cy="12" r="9" />
                <line x1="12" y1="10" x2="12" y2="16" />
                <circle cx="12" cy="7" r="1" fill="currentColor" />
              </svg>
            </button>
            <span className="id-circle-label">
              {heroText.actions.quickOverview}
            </span>
          </div>
        </div>

        <div className="id-pass-pill">{heroText.pill}</div>
      </div>

      {showQuickModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={heroText.quickModalTitle}
          onClick={() => setShowQuickModal(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <strong
                style={{ fontFamily: "var(--font-pixel)", fontSize: "13px" }}
              >
                {heroText.quickModalTitle}
              </strong>
              <button
                type="button"
                className="pixel-btn primary"
                onClick={() => setShowQuickModal(false)}
              >
                {heroText.quickModalClose}
              </button>
            </div>
            <p style={{ marginTop: 0 }}>
              <strong>{profile.name}</strong> —{" "}
              {lang === "id"
                ? "Mahasiswa Sarjana Terapan Teknik Telekomunikasi, Politeknik Negeri Semarang."
                : "Applied Bachelor Student in Telecommunication Engineering, Politeknik Negeri Semarang."}
            </p>
            <div className="trait-list" style={{ marginBottom: "14px" }}>
              {about.traits[lang].map((trait) => (
                <span key={trait} className="trait-chip">
                  {trait}
                </span>
              ))}
            </div>
            <div className="tag-row">
              {about.skills.map((skill) => (
                <span key={skill} className="tag-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
