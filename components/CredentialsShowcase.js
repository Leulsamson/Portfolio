import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faDownload,
  faEye,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

export const CredentialsShowcase = ({ title, ctaLabel, items = [] }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openItem, setOpenItem] = useState(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!openItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openItem]);

  useEffect(() => {
    if (items.length <= 1 || openItem) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [items.length, openItem]);

  const handleOpenItem = (item) => {
    setOpenItem(item);
    window.setTimeout(() => {
      if (viewerRef.current) {
        viewerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 60);
  };

  const current = items[activeSlide] || items[0];
  if (!current) return null;

  return (
    <section id="credentials" className="etech-section showcase-section reveal-target">
      <div className="etech-container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <h2 className="section-h2 showcase-heading mb-0">
            <span className="orange-underline">{title}</span>
          </h2>
          <button
            type="button"
            className="etech-pill-cta"
            onClick={() => handleOpenItem(current)}
          >
            <span>{ctaLabel || 'View All Records'}</span>
            <span className="cta-circle" aria-hidden="true">
              <FontAwesomeIcon icon={faArrowRight} />
            </span>
          </button>
        </div>

        <div className="showcase-banner">
          <img
            src={current.thumb}
            alt={current.title}
            className="showcase-bg-img"
          />
          <div className="showcase-overlay" />

          <div className="showcase-content">
            <span className="showcase-cat-pill mb-3">{current.category}</span>
            <h3 className="showcase-h2 mb-3">{current.title}</h3>
            <p className="showcase-meta mb-3">{current.meta}</p>
            <p className="showcase-desc mb-4">{current.description}</p>
            <button
              type="button"
              className="etech-hero-cta"
              onClick={() => handleOpenItem(current)}
            >
              <FontAwesomeIcon icon={faEye} aria-hidden="true" />
              <span>{current.actionLabel}</span>
            </button>

            <div className="showcase-progress-track mt-4">
              <div
                key={activeSlide}
                className="showcase-progress-fill"
              />
            </div>
          </div>

          <div className="showcase-tabs" role="tablist" aria-label="Credential records">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                className={`showcase-tab-btn ${idx === activeSlide ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveSlide(idx);
                  handleOpenItem(item);
                }}
              >
                <div className="showcase-tab-thumb">
                  <img src={item.thumb} alt="" aria-hidden="true" />
                </div>
                <div className="showcase-tab-text">
                  <span className="showcase-tab-cat">{item.category}</span>
                  <span className="showcase-tab-title">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {openItem && (
          <div
            ref={viewerRef}
            className="doc-inline-viewer mt-4"
            role="region"
            aria-labelledby="doc-viewer-title"
          >
            <div className="doc-modal-header">
              <div>
                <span className="credential-badge mb-2 d-inline-block">
                  {openItem.category}
                </span>
                <h3 id="doc-viewer-title" className="doc-modal-title mb-1">
                  {openItem.title}
                </h3>
                <p className="doc-modal-meta mb-0">{openItem.meta}</p>
              </div>
              <button
                type="button"
                className="doc-modal-close"
                onClick={() => setOpenItem(null)}
                aria-label="Close document preview"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            <div className="doc-modal-body">
              {openItem.type === 'images' && openItem.files && (
                <div
                  className={`doc-images-grid ${
                    openItem.files.length > 1
                      ? 'doc-images-two'
                      : 'doc-images-single'
                  }`}
                >
                  {openItem.files.map((file) => (
                    <figure className="doc-figure mb-0" key={file.src}>
                      <img
                        src={file.src}
                        alt={file.caption}
                        className="doc-preview-image"
                      />
                      <figcaption className="doc-caption">{file.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {openItem.type === 'pdf' && (
                <div className="doc-pdf-container">
                  {openItem.summary && (
                    <div className="doc-summary-grid mb-3">
                      {openItem.summary.map((row) => (
                        <div className="doc-summary-item" key={row.label}>
                          <span className="doc-summary-label">{row.label}</span>
                          <span className="doc-summary-value">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="doc-pdf-frame-wrap">
                    <iframe
                      src={`${openItem.pdfSrc}#view=FitH`}
                      title={openItem.title}
                      className="doc-pdf-frame"
                    />
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <a
                      href={openItem.pdfSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="etech-pill-cta"
                    >
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                      <span>Open Full PDF</span>
                    </a>
                    <a
                      href={openItem.pdfSrc}
                      download
                      className="etech-outline-orange-btn"
                    >
                      <FontAwesomeIcon icon={faDownload} />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
