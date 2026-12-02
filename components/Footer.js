import React, { useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faComments,
  faEnvelope,
  faLocationDot,
  faPhone,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

export const Footer = ({ links = [], description }) => {
  const [fabOpen, setFabOpen] = useState(false);

  return (
    <>
      <footer id="contact" className="etech-footer">
        <div className="etech-footer-inner">
          <div className="footer-grid">
            <div>
              <div className="footer-brand mb-3">
                <span className="logo-mark" aria-hidden="true">
                  L
                </span>
                <span>Leul Samson</span>
              </div>
              <p className="footer-mission mb-4">
                {description ||
                  'Software Engineer building full-stack web applications, ERPNext deployments, and reliable digital systems.'}
              </p>
              <div className="footer-social-row" aria-label="Social links">
                {links.map((item) => (
                  <Link key={item.title} href={item.link}>
                    <a
                      className="footer-social-btn"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.title}
                      title={item.title}
                    >
                      {item.icon && <FontAwesomeIcon icon={item.icon} />}
                    </a>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="footer-col-title">Navigation</h3>
              <ul className="footer-col-links">
                <li><Link href="#projects"><a>Projects</a></Link></li>
                <li><Link href="#capabilities"><a>Capabilities</a></Link></li>
                <li><Link href="#endorsements"><a>About &amp; Experience</a></Link></li>
                <li><Link href="#credentials"><a>Credentials</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-title">Featured Work</h3>
              <ul className="footer-col-links">
                <li>
                  <a href="https://github.com/AG-Technology/erp-next-etfruit" target="_blank" rel="noreferrer">
                    EtFruit ERPNext
                  </a>
                </li>
                <li>
                  <a href="https://licence-management-system-one.vercel.app" target="_blank" rel="noreferrer">
                    Licence Management
                  </a>
                </li>
                <li>
                  <a href="https://hospital-management-system-snowy-nu.vercel.app" target="_blank" rel="noreferrer">
                    Hospital Management
                  </a>
                </li>
                <li>
                  <a href="/Leul_Samson_CV.pdf" target="_blank" rel="noreferrer">
                    Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-title">Contact</h3>
              <ul className="footer-contact-list">
                <li>
                  <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                  <a href="mailto:leuls4345@gmail.com">leuls4345@gmail.com</a>
                </li>
                <li>
                  <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
                  <a href="tel:+251922774372">+251 922 774 372</a>
                </li>
                <li>
                  <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                  <span>Addis Ababa, Ethiopia</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-copyright">
            <small>&copy; {new Date().getFullYear()} Leul Samson. All rights reserved.</small>
            <small>leuls4345@gmail.com</small>
          </div>
        </div>
      </footer>

      {/* Floating Pulsing FAB */}
      <div className="etech-fab-wrap">
        {fabOpen && (
          <div className="fab-popover" role="dialog" aria-label="Quick contact">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <strong className="fab-popover-title">Quick Contact</strong>
              <button
                type="button"
                className="fab-close"
                onClick={() => setFabOpen(false)}
                aria-label="Close quick contact"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
            <p className="fab-popover-text mb-3">
              Reach out directly for software engineering roles or project inquiries.
            </p>
            <div className="d-flex flex-column gap-2">
              <a href="mailto:leuls4345@gmail.com" className="fab-action-link">
                <FontAwesomeIcon icon={faEnvelope} />
                <span>leuls4345@gmail.com</span>
              </a>
              <a href="tel:+251922774372" className="fab-action-link">
                <FontAwesomeIcon icon={faPhone} />
                <span>+251 922 774 372</span>
              </a>
            </div>
          </div>
        )}
        <button
          type="button"
          className="etech-fab"
          onClick={() => setFabOpen((prev) => !prev)}
          aria-label="Toggle quick contact"
        >
          <FontAwesomeIcon icon={fabOpen ? faXmark : faComments} />
          <span className="fab-status-dot" aria-hidden="true" />
        </button>
      </div>
    </>
  );
};
