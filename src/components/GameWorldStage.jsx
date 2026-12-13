import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReveal } from "../utils/useReveal";

const STATION_META = [
  {
    id: "about",
    img: "/images/game/objects/obj-info-sign.png",
    posPercent: 14,
  },
  {
    id: "experience",
    img: "/images/game/objects/obj-digital-camera.png",
    posPercent: 32,
  },
  {
    id: "projects",
    img: "/images/game/objects/obj-retro-monitor.png",
    posPercent: 50,
  },
  {
    id: "certificates",
    img: "/images/game/objects/obj-cd-player.png",
    posPercent: 68,
  },
  {
    id: "contact",
    img: "/images/game/objects/obj-flip-phone.png",
    posPercent: 86,
  },
];

export default function GameWorldStage({ worldText }) {
  const [sectionRef, visible] = useReveal();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isWalking, setIsWalking] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [showDust, setShowDust] = useState(false);
  const [reactingIdx, setReactingIdx] = useState(null);
  const [interactBurstIdx, setInteractBurstIdx] = useState(null);

  const walkTimerRef = useRef(null);
  const jumpTimerRef = useRef(null);
  const dustTimerRef = useRef(null);
  const reactTimerRef = useRef(null);
  const burstTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (walkTimerRef.current) clearTimeout(walkTimerRef.current);
      if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
      if (dustTimerRef.current) clearTimeout(dustTimerRef.current);
      if (reactTimerRef.current) clearTimeout(reactTimerRef.current);
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    };
  }, []);

  const triggerStationReaction = useCallback((idx, withBurst = false) => {
    if (reactTimerRef.current) clearTimeout(reactTimerRef.current);
    setReactingIdx(idx);
    reactTimerRef.current = window.setTimeout(() => {
      setReactingIdx(null);
    }, 450);

    if (withBurst) {
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
      setInteractBurstIdx(idx);
      burstTimerRef.current = window.setTimeout(() => {
        setInteractBurstIdx(null);
      }, 520);
    }
  }, []);

  const movePlayer = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(STATION_META.length - 1, nextIdx));
      if (clamped === activeIdx) return;

      if (walkTimerRef.current) clearTimeout(walkTimerRef.current);
      setIsWalking(true);
      setActiveIdx(clamped);
      triggerStationReaction(clamped);

      walkTimerRef.current = window.setTimeout(() => {
        setIsWalking(false);
      }, 360);
    },
    [activeIdx, triggerStationReaction]
  );

  const jumpPlayer = useCallback(() => {
    if (isJumping) return;

    if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
    if (dustTimerRef.current) clearTimeout(dustTimerRef.current);

    setIsJumping(true);
    setShowDust(true);
    triggerStationReaction(activeIdx);

    dustTimerRef.current = window.setTimeout(() => {
      setShowDust(false);
    }, 400);

    jumpTimerRef.current = window.setTimeout(() => {
      setIsJumping(false);
    }, 580);
  }, [isJumping, activeIdx, triggerStationReaction]);

  const jumpToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const target = e.target;
      if (target) {
        const tag = target.tagName;
        if (
          ["INPUT", "TEXTAREA", "SELECT"].includes(tag) ||
          target.isContentEditable
        ) {
          return;
        }
        const insideStage =
          sectionRef.current && sectionRef.current.contains(target);
        if (!insideStage && ["BUTTON", "A"].includes(tag)) {
          return;
        }
      }
      if (document.querySelector('[role="dialog"]')) return;

      const stageEl = sectionRef.current;
      if (stageEl) {
        const rect = stageEl.getBoundingClientRect();
        const inViewport =
          rect.bottom > 80 && rect.top < window.innerHeight - 80;
        if (!inViewport) return;
      }

      const key = e.key.toLowerCase();

      if (
        e.code === "Space" ||
        e.key === " " ||
        e.key === "ArrowUp" ||
        key === "w"
      ) {
        e.preventDefault();
        if (!e.repeat) jumpPlayer();
      } else if (key === "a" || e.key === "ArrowLeft") {
        if (e.key === "ArrowLeft") e.preventDefault();
        movePlayer(activeIdx - 1);
      } else if (key === "d" || e.key === "ArrowRight") {
        if (e.key === "ArrowRight") e.preventDefault();
        movePlayer(activeIdx + 1);
      } else if (key === "e") {
        triggerStationReaction(activeIdx, true);
        jumpToSection(STATION_META[activeIdx].id);
      }
    };

    const onKeySuppress = (e) => {
      const target = e.target;
      if (target) {
        const tag = target.tagName;
        if (
          ["INPUT", "TEXTAREA", "SELECT"].includes(tag) ||
          target.isContentEditable
        ) {
          return;
        }
        const insideStage =
          sectionRef.current && sectionRef.current.contains(target);
        if (!insideStage && ["BUTTON", "A"].includes(tag)) {
          return;
        }
      }
      if (document.querySelector('[role="dialog"]')) return;
      const stageEl = sectionRef.current;
      if (stageEl) {
        const rect = stageEl.getBoundingClientRect();
        const inViewport =
          rect.bottom > 80 && rect.top < window.innerHeight - 80;
        if (!inViewport) return;
      }
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", onKeyDown, {
      capture: true,
      passive: false,
    });
    window.addEventListener("keypress", onKeySuppress, {
      capture: true,
      passive: false,
    });
    window.addEventListener("keyup", onKeySuppress, {
      capture: true,
      passive: false,
    });
    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true });
      window.removeEventListener("keypress", onKeySuppress, { capture: true });
      window.removeEventListener("keyup", onKeySuppress, { capture: true });
    };
  }, [activeIdx, movePlayer, jumpPlayer, jumpToSection, sectionRef]);

  const activeStation = worldText.stations[activeIdx];
  const activeMeta = STATION_META[activeIdx];

  const spriteSrc = isJumping
    ? "/images/game/characters/player-jump.png"
    : isWalking
    ? "/images/game/characters/player-walk.png"
    : "/images/game/characters/player-idle.png";

  const spriteStateClass = isJumping
    ? "jumping"
    : isWalking
    ? "walking"
    : "idle";

  return (
    <section
      id="world-stage"
      ref={sectionRef}
      className={`world-section reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{worldText.eyebrow}</span>
            <h2 className="section-title">{worldText.title}</h2>
            <p className="section-subtitle">{worldText.subtitle}</p>
          </div>
        </div>

        <div
          className="game-stage-frame"
          tabIndex={0}
          aria-label={worldText.title}
        >
          <div className="game-hud-bar">
            <div className="game-hud-left">
              <img
                src="/images/game/ui/hud-life-bar.svg"
                alt="LIFE indicator"
                className="game-hud-widget"
              />
              <img
                src="/images/game/ui/hud-score-counter.svg"
                alt="Score counter"
                className="game-hud-widget"
              />
            </div>
            <img
              src="/images/game/ui/hud-controls-hint.svg"
              alt="Controls hint A D SPACE E"
              className="game-hud-controls"
            />
          </div>

          <div className="game-canvas-area">
            <div className="world-skyline" aria-hidden="true" />
            <img
              src="/images/game/environment/platform-floating.png"
              alt=""
              className="world-floating-platform pixelated"
              aria-hidden="true"
            />
            <img
              src="/images/game/objects/obj-y2k-star.png"
              alt=""
              className="world-floating-star pixelated"
              aria-hidden="true"
            />
            <img
              src="/images/game/environment/env-tree.png"
              alt=""
              className="world-tree pixelated"
              aria-hidden="true"
            />
            <img
              src="/images/game/environment/env-grass-flowers.png"
              alt=""
              className="world-grass pixelated"
              aria-hidden="true"
            />

            <div className="world-stations">
              {STATION_META.map((meta, idx) => {
                const st = worldText.stations[idx];
                const isActive = idx === activeIdx;
                const isReacting = idx === reactingIdx;
                const showBurst = isActive || idx === interactBurstIdx;
                return (
                  <button
                    key={meta.id}
                    type="button"
                    className={`world-station-btn ${isActive ? "active" : ""} ${
                      isReacting ? "reacting" : ""
                    }`}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      movePlayer(idx);
                      triggerStationReaction(idx, true);
                      jumpToSection(meta.id);
                    }}
                    title={`${st.obj} — ${st.label}`}
                  >
                    {showBurst && (
                      <div
                        className={`station-sparkle ${
                          idx === interactBurstIdx ? "burst" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <img
                          src="/images/game/effects/fx-sparkle.png"
                          alt=""
                          className="station-sparkle-strip pixelated"
                        />
                      </div>
                    )}
                    <img
                      src={meta.img}
                      alt={st.obj}
                      className="station-obj-img pixelated"
                    />
                    <span className="station-tag">{st.label}</span>
                  </button>
                );
              })}
            </div>

            {showDust && (
              <div
                className="world-dust-wrap"
                style={{ left: `${activeMeta.posPercent}%` }}
                aria-hidden="true"
              >
                <img
                  src="/images/game/effects/fx-jump-dust.png"
                  alt=""
                  className="world-dust-strip pixelated"
                />
              </div>
            )}

            <div
              className={`world-player-wrap ${isJumping ? "is-jumping" : ""}`}
              style={{ left: `${activeMeta.posPercent}%` }}
              aria-hidden="true"
            >
              <img
                src={spriteSrc}
                alt="SAIFUL.ZIP character"
                className={`world-player-sprite pixelated ${spriteStateClass}`}
              />
            </div>

            <div className="world-ground pixelated" aria-hidden="true" />
          </div>

          <div className="world-stage-footer">
            <div className="world-active-info">
              <span className="world-active-badge">{activeStation.label}</span>
              <span style={{ fontSize: "13px", color: "var(--slate)" }}>
                {worldText.stationPrompt}
              </span>
            </div>

            <div className="world-stage-controls">
              <button
                type="button"
                className="pixel-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  movePlayer(activeIdx - 1);
                }}
                disabled={activeIdx === 0}
              >
                ◀ {worldText.moveLeft}
              </button>
              <button
                type="button"
                className="pixel-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  jumpPlayer();
                }}
              >
                ▲ {worldText.jumpAction}
              </button>
              <button
                type="button"
                className="pixel-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  movePlayer(activeIdx + 1);
                }}
                disabled={activeIdx === STATION_META.length - 1}
              >
                {worldText.moveRight} ▶
              </button>
              <button
                type="button"
                className="pixel-btn primary"
                onClick={(e) => {
                  e.currentTarget.blur();
                  jumpToSection(activeMeta.id);
                }}
              >
                {worldText.jumpBtn} (E)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
