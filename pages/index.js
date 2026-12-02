import React, { Fragment, useEffect } from 'react';
import { Nav } from '../components/Navbar';
import { Intro } from '../components/Intro';
import { ProjectCarousel } from '../components/ProjectCarousel';
import { FlipCapabilities } from '../components/FlipCapabilities';
import { SplitEndorsements } from '../components/SplitEndorsements';
import { CredentialsShowcase } from '../components/CredentialsShowcase';
import { Footer } from '../components/Footer';
import {
  contact,
  credentials,
  endorsements,
  flipCapabilities,
  intro,
  navigation,
  projects,
  SEO,
  techStack,
} from '../config/config';
import { Header } from '../components/Header';

export default function Home() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-target');
    if (!targets.length) return undefined;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const searchableItems = [
    ...projects.cards.map((p) => ({
      title: p.title,
      category: `Project · ${p.tag || 'Portfolio'}`,
      href: '#projects',
    })),
    ...credentials.items.map((c) => ({
      title: c.title,
      category: `Credential · ${c.category}`,
      href: '#credentials',
    })),
    ...flipCapabilities.cards.map((f) => ({
      title: f.title,
      category: 'Capability',
      href: '#capabilities',
    })),
  ];

  return (
    <Fragment>
      <Header seo={SEO} />
      <Nav
        title={navigation.name}
        links={navigation.links}
        megaMenuCategories={navigation.megaMenuCategories}
        searchableItems={searchableItems}
      />
      <main>
        <Intro
          slides={intro.slides}
          image={intro.image}
          altImage={intro.altImage}
          buttons={intro.buttons}
        />
        <div className="etech-arch-wrapper">
          <ProjectCarousel
            title={projects.title}
            cards={projects.cards}
          />
          <FlipCapabilities
            eyebrow={flipCapabilities.eyebrow}
            title={flipCapabilities.title}
            description={flipCapabilities.description}
            cards={flipCapabilities.cards}
          />
          <SplitEndorsements
            eyebrow={endorsements.eyebrow}
            title={endorsements.title}
            description={endorsements.description}
            ctaLabel={endorsements.ctaLabel}
            ctaLink={endorsements.ctaLink}
            cards={endorsements.cards}
            techStack={techStack}
          />
          <CredentialsShowcase
            title={credentials.title}
            ctaLabel={credentials.ctaLabel}
            items={credentials.items}
          />
        </div>
      </main>
      <Footer links={contact.buttons} description={contact.description} />
    </Fragment>
  );
}
