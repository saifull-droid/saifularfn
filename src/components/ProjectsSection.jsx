import React, { useState } from 'react';
import { useReveal } from '../utils/useReveal';
import { usePointerTilt } from '../utils/usePointerTilt';

function FeaturedProjectCard({ featured, projectsText, lang }) {
  const { ref, tiltHandlers } = usePointerTilt(3.2);

  return (
    <div className="project-tilt-perspective stagger-item" style={{ '--stagger': 0 }}>
      <article ref={ref} className="project-featured tilt-card" {...tiltHandlers}>
        <div className="card-glare-layer" aria-hidden="true" />
        <div>
          <div className="featured-status-row">
            <span className="status-in-progress">{featured.status[lang]}</span>
            <span className="featured-cat">
              {projectsText.featuredLabel} · {featured.category[lang]}
            </span>
          </div>
          <h3>01. {featured.title}</h3>
          <p>{featured.description[lang]}</p>
          <div className="tag-row">
            {featured.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="featured-visual-box">
          <img
            src="/images/game/objects/obj-retro-monitor.png"
            alt="Retro Monitor"
            className="pixelated"
          />
          <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '10.5px', color: 'var(--lime)' }}>
            2.4 GHz / 5 GHz // RUCKUS R550
          </span>
        </div>
      </article>
    </div>
  );
}

function ProjectRowCard({ proj, idx, lang }) {
  const { ref, tiltHandlers } = usePointerTilt(4);

  return (
    <div
      className="project-tilt-perspective stagger-item"
      style={{ '--stagger': Math.min(idx + 1, 6) }}
    >
      <article
        ref={ref}
        className={`project-row-card project-group-${proj.group} tilt-card`}
        {...tiltHandlers}
      >
        <div className="card-glare-layer" aria-hidden="true" />
        <div>
          <div className="project-num-head" style={{ marginBottom: '10px' }}>
            <span className="project-num">{String(proj.id).padStart(2, '0')}</span>
            <h4>{proj.title}</h4>
          </div>
          <p>{proj.description[lang]}</p>
        </div>
        <div className="tag-row">
          {proj.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}

export default function ProjectsSection({ projectsText, projectsData, lang }) {
  const [sectionRef, visible] = useReveal();
  const [filter, setFilter] = useState('all');

  const featured = projectsData.find((p) => p.featured);
  const rest = projectsData.filter((p) => !p.featured);
  const visibleProjects =
    filter === 'all' ? rest : rest.filter((p) => p.group === filter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`cv-section projects-band reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">{projectsText.eyebrow}</span>
            <h2 className="section-title">{projectsText.title}</h2>
            <p className="section-subtitle">{projectsText.subtitle}</p>
          </div>
        </div>

        {/* Featured Final Year Project: WLAN Analysis Using RUCKUS R550 */}
        {featured && (
          <FeaturedProjectCard
            featured={featured}
            projectsText={projectsText}
            lang={lang}
          />
        )}

        {/* Filter Bar */}
        <div className="project-filters" role="group" aria-label="Project Filter">
          <button
            type="button"
            className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {projectsText.filters.all}
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === 'network' ? 'active' : ''}`}
            onClick={() => setFilter('network')}
          >
            {projectsText.filters.network}
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === 'systems' ? 'active' : ''}`}
            onClick={() => setFilter('systems')}
          >
            {projectsText.filters.systems}
          </button>
        </div>

        {/* Remaining 7 Projects in Numbered Editorial Grid */}
        <div className="projects-editorial-list">
          {visibleProjects.map((proj, idx) => (
            <ProjectRowCard key={proj.id} proj={proj} idx={idx} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
