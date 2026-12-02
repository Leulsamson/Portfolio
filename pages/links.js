import React, { Fragment } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { Footer } from '../components/Footer';
import { contact, links, SEO } from '../config/config';
import { Header } from '../components/Header';

export default function LinksPage() {
  return (
    <Fragment>
      <Header seo={SEO} />
      <div className="etech-links-page d-flex flex-column justify-content-between min-vh-100">
        <div className="etech-container py-5 text-center">
          <div className="d-flex justify-content-start mb-4">
            <Link href="/">
              <a className="etech-pill-cta">
                <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
                <span>Back to Portfolio</span>
              </a>
            </Link>
          </div>
          <img
            className="links-avatar my-3"
            width="132"
            height="132"
            src={links.image}
            alt="Portrait of Leul Samson"
          />
          <h1 className="section-h2 mt-2 mb-1">{links.title}</h1>
          <p className="links-subtitle mb-4">{links.description}</p>
          <div className="links-stack mx-auto">
            {links.cards.map((value, index) => (
              <Link key={index} href={value.link}>
                <a target="_blank" rel="noreferrer" className="etech-link-card">
                  {value.icon && <FontAwesomeIcon icon={value.icon} aria-hidden="true" />}
                  <span>{value.title}</span>
                </a>
              </Link>
            ))}
          </div>
        </div>
        <Footer links={contact.buttons} description={contact.description} />
      </div>
    </Fragment>
  );
}
