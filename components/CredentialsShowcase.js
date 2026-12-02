import React, { useEffect, useState } from 'react';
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
  const [modalItem, setModalItem] = useState(null);

  useEffect(() => {
    if (!modalItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalItem(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalItem]);

  useEffect(() => {
    if (items.length <= 1 || modalItem) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [items.length, modalItem]);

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
            onClick={() => setModalItem(current)}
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
              onClick={() => setModalItem(current)}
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
                  setModalItem(item);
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
      </div>

      {modalItem && (
        <div
          className="etech-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalItem(null);
            }
          }}
        >
          <div
            className={`doc-modal-dialog ${
              modalItem.files && modalItem.files.length > 1 ? 'doc-modal-wide' : ''
            }`}
          >
            <div className="doc-modal-header">
              <div>
                <span className="credential-badge mb-2 d-inline-block">
                  {modalItem.category}
                </span>
                <h3 id="doc-modal-title" className="doc-modal-title mb-1">
                  {modalItem.title}
                </h3>
                <p className="doc-modal-meta mb-0">{modalItem.meta}</p>
              </div>
              <button
                type="button"
                className="doc-modal-close"
                onClick={() => setModalItem(null)}
                aria-label="Close document preview"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            <div className="doc-modal-body">
              {modalItem.type === 'images' && modalItem.files && (
                <div
                  className={`doc-images-grid ${
                    modalItem.files.length > 1
                      ? 'doc-images-two'
                      : 'doc-images-single'
                  }`}
                >
                  {modalItem.files.map((file) => (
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

              {modalItem.type === 'pdf' && (
                <div className="doc-pdf-container">
                  {modalItem.summary && (
                    <div className="doc-summary-grid mb-3">
                      {modalItem.summary.map((row) => (
                        <div className="doc-summary-item" key={row.label}>
                          <span className="doc-summary-label">{row.label}</span>
                          <span className="doc-summary-value">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="doc-pdf-frame-wrap">
                    <iframe
                      src={`${modalItem.pdfSrc}#view=FitH`}
                      title={modalItem.title}
                      className="doc-pdf-frame"
                    />
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <a
                      href={modalItem.pdfSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="etech-pill-cta"
                    >
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                      <span>Open Full PDF</span>
                    </a>
                    <a
                      href={modalItem.pdfSrc}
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
        </div>
      )}
    </section>
  );
};
