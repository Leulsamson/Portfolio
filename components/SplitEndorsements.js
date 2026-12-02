import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

const DEVICON_BASE_URL =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const SplitEndorsements = ({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaLink,
  cards = [],
  techStack = [],
}) => {
  return (
    <section id="endorsements" className="etech-section reveal-target">
      <div className="etech-container">
        <div className="split-layout">
          <div className="split-left">
            <p className="section-eyebrow mb-2">{eyebrow}</p>
            <h2 className="section-h2 mb-3">{title}</h2>
            <p className="split-desc mb-4">{description}</p>
            {ctaLink && (
              <Link href={ctaLink}>
                <a
                  target="_blank"
                  rel="noreferrer"
                  className="etech-pill-cta"
                >
                  <span>{ctaLabel}</span>
                  <span className="cta-circle" aria-hidden="true">
                    <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </a>
              </Link>
            )}
          </div>

          <div className="split-right">
            {cards.map((card) => (
              <article className="testimonial-card" key={card.name}>
                <span className="testimonial-badge">{card.badge}</span>
                <h3 className="testimonial-name">{card.name}</h3>
                <p className="testimonial-role">{card.role}</p>
                <p className="testimonial-quote mb-0">{card.quote}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="partner-strip-wrap">
          <div className="partner-strip" aria-label="Core technology stack">
            {techStack.map((tech) => (
              <div className="partner-logo-item" key={tech.name} title={tech.name}>
                <img
                  src={`${DEVICON_BASE_URL}/${tech.icon}`}
                  alt={tech.name}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
