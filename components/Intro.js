import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faFileArrowDown } from '@fortawesome/free-solid-svg-icons';
import { ParticleCanvas } from './ParticleCanvas';

export const Intro = ({ slides = [], image, altImage, buttons = [] }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [photoActive, setPhotoActive] = useState(false);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeSlide] || slides[0] || {};
  const resumeBtn = buttons.find((b) => !b.isPrimary);

  return (
    <section className="etech-hero">
      <ParticleCanvas />
      <div className="etech-container hero-inner">
        <div className="row align-items-center g-5">
          <div className="col-lg-8">
            <div key={activeSlide} className="hero-slide-content">
              <p className="hero-eyebrow mb-3">{current.eyebrow}</p>
              <h1 className="hero-h1 mb-4">{current.title}</h1>
              <p className="hero-sub mb-4">{current.description}</p>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <Link href={current.ctaLink || '#contact'}>
                  <a className="etech-hero-cta">
                    <span>{current.ctaLabel || 'CONTACT US'}</span>
                    <span className="hero-cta-circle" aria-hidden="true">
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </a>
                </Link>
                {resumeBtn && (
                  <Link href={resumeBtn.link}>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      className="etech-hero-secondary"
                    >
                      <FontAwesomeIcon icon={faFileArrowDown} aria-hidden="true" />
                      <span>{resumeBtn.title}</span>
                    </a>
                  </Link>
                )}
              </div>
            </div>

            {slides.length > 1 && (
              <div className="hero-slide-dots mt-4" role="tablist" aria-label="Hero highlights">
                {slides.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={`Slide ${idx + 1}: ${s.title}`}
                    className={`hero-dot ${idx === activeSlide ? 'is-active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="col-lg-4 d-flex justify-content-center justify-content-lg-end">
            <button
              type="button"
              className={`hero-portrait-card ${photoActive ? 'is-clicked' : ''}`}
              onClick={() => setPhotoActive((prev) => !prev)}
              aria-pressed={photoActive}
              aria-label="Toggle profile spotlight"
            >
              <div className="hero-portrait-media">
                <img
                  src={photoActive && altImage ? altImage : image}
                  alt="Portrait of Leul Samson"
                  className="hero-portrait-img"
                />
                <span className="hero-portrait-shine" aria-hidden="true" />
              </div>
              <div className="hero-portrait-meta">
                <span className="portrait-name">Leul Samson</span>
                <span className="portrait-stats">
                  {photoActive
                    ? 'Software Engineer · leuls4345@gmail.com'
                    : 'CGPA 3.65 · Exit Exam 86.25%'}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
