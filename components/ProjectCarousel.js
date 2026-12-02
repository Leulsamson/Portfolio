import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  faArrowUpRightFromSquare,
  faPlay,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

function ProjectCard({ project }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      setIsPlaying(true);
    }
  };

  const pauseVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.pause();
    setIsPlaying(false);
  };

  const toggleVideo = () => {
    if (isPlaying) {
      pauseVideo();
    } else {
      playVideo();
    }
  };

  return (
    <article
      className="etech-project-card"
      onMouseEnter={project.video ? playVideo : undefined}
      onMouseLeave={project.video ? pauseVideo : undefined}
      onFocus={project.video ? playVideo : undefined}
      onBlur={project.video ? pauseVideo : undefined}
    >
      <div
        className="etech-card-media"
        onClick={project.video ? toggleVideo : undefined}
      >
        {project.video ? (
          <>
            <video
              ref={videoRef}
              src={project.video}
              poster={project.image}
              muted
              loop
              playsInline
              preload="metadata"
              className="etech-card-video"
            />
            <span
              className={`video-hover-badge ${isPlaying ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              <FontAwesomeIcon icon={faPlay} />
              <span>Hover to play</span>
            </span>
          </>
        ) : (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
          />
        )}
      </div>
      <div className="etech-card-body">
        {project.tag && <span className="etech-card-tag">{project.tag}</span>}
        <h3 className="etech-card-title">{project.title}</h3>
        <p className="etech-card-desc">{project.description}</p>
        <div className="d-flex flex-wrap gap-2 mt-auto pt-2">
          {project.demo && (
            <Link href={project.demo}>
              <a
                className="etech-outline-orange-btn"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                <span>Live Demo</span>
              </a>
            </Link>
          )}
          {project.github && (
            <Link href={project.github}>
              <a
                className="etech-outline-orange-btn"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faGithub} />
                <span>GitHub</span>
              </a>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export const ProjectCarousel = ({ title, cards = [] }) => {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(window.innerWidth < 768 ? 1 : 3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  if (!cards.length) return null;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % cards.length);
  };

  const displayed = [];
  for (let i = 0; i < Math.min(visibleCount, cards.length); i += 1) {
    displayed.push(cards[(startIndex + i) % cards.length]);
  }

  return (
    <section id="projects" className="projects-arch-section reveal-target">
      <div className="etech-container">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <p className="section-eyebrow mb-2">Portfolio Showcase</p>
            <h2 className="section-h2 mb-0">{title}</h2>
          </div>
          <div className="carousel-controls" aria-label="Project carousel controls">
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={handleNext}
              aria-label="Next project"
            >
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>

        <div className="etech-projects-grid">
          {displayed.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
