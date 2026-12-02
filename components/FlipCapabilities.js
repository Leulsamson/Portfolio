import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export const FlipCapabilities = ({ eyebrow, title, description, cards = [] }) => {
  const [flippedIndex, setFlippedIndex] = useState(null);

  return (
    <section id="capabilities" className="etech-section reveal-target">
      <div className="etech-container">
        <div className="capabilities-intro mb-5">
          <div className="eyebrow-with-bar mb-3">
            <span className="accent-bar" aria-hidden="true" />
            <span className="section-eyebrow">{eyebrow}</span>
          </div>
          <h2 className="section-h2 mb-3">{title}</h2>
          <p className="capabilities-desc mb-0">{description}</p>
        </div>

        <div className="flip-grid">
          {cards.map((card, idx) => {
            const isFlipped = flippedIndex === idx;
            return (
              <div
                key={card.title}
                className={`flip-card-col ${isFlipped ? 'is-flipped' : ''}`}
                tabIndex={0}
                role="button"
                aria-pressed={isFlipped}
                onClick={() => setFlippedIndex(isFlipped ? null : idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlippedIndex(isFlipped ? null : idx);
                  }
                }}
              >
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="flip-icon-wrap" aria-hidden="true">
                      <FontAwesomeIcon icon={card.icon} />
                    </div>
                    <h3 className="flip-front-title">{card.title}</h3>
                    <span className="flip-hint">Hover or tap for stack</span>
                  </div>

                  <div className="flip-card-back">
                    <h4 className="flip-back-heading">{card.title}</h4>
                    <ul className="flip-back-list">
                      {card.backLinks.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
