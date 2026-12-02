import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faChevronDown,
  faMagnifyingGlass,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

export const Nav = ({
  title,
  links = [],
  megaMenuCategories = [],
  searchableItems = [],
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(
    megaMenuCategories[0]?.id || 'engineering'
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, searchOpen]);

  const activeCategory =
    megaMenuCategories.find((c) => c.id === activeCategoryId) ||
    megaMenuCategories[0];

  const filteredSearch = searchQuery.trim()
    ? searchableItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : searchableItems.slice(0, 6);

  return (
    <>
      <header
        className={`etech-header ${isScrolled ? 'is-scrolled' : ''}`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="etech-container header-inner">
          <Link href="/">
            <a className="header-logo">
              <span className="logo-mark" aria-hidden="true">
                L
              </span>
              <span className="logo-text">{title}</span>
            </a>
          </Link>

          <nav className="header-nav d-none d-lg-flex align-items-center" aria-label="Main navigation">
            {links.map((item) =>
              item.hasMegaMenu ? (
                <button
                  key={item.title}
                  type="button"
                  className={`header-nav-link header-nav-btn ${megaOpen ? 'is-active' : ''}`}
                  onMouseEnter={() => setMegaOpen(true)}
                  onClick={() => setMegaOpen((prev) => !prev)}
                  aria-expanded={megaOpen}
                >
                  <span>{item.title}</span>
                  <FontAwesomeIcon icon={faChevronDown} className="nav-chevron" />
                </button>
              ) : (
                <Link key={item.title} href={item.link}>
                  <a
                    className="header-nav-link"
                    onClick={() => setMegaOpen(false)}
                  >
                    {item.title}
                  </a>
                </Link>
              )
            )}

            <span className="header-divider" aria-hidden="true" />

            <button
              type="button"
              className="header-search-trigger"
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Open portfolio search"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
              <span>SEARCH</span>
            </button>

            <Link href="#contact">
              <a className="etech-pill-cta header-cta">
                <span>Contact Us</span>
                <span className="cta-circle" aria-hidden="true">
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
              </a>
            </Link>
          </nav>

          <button
            type="button"
            className={`hamburger-btn d-lg-none ${mobileOpen ? 'is-open' : ''}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Desktop Split Mega-Menu */}
        {megaOpen && activeCategory && (
          <div className="mega-menu" role="region" aria-label="Capabilities menu">
            <div className="mega-menu-left">
              <p className="mega-eyebrow">Engineering &amp; Credentials</p>
              <h3 className="mega-title">{activeCategory.label}</h3>
              <p className="mega-summary">{activeCategory.summary}</p>
              <div className="mega-pills">
                {megaMenuCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`mega-pill-btn ${
                      cat.id === activeCategory.id ? 'is-active' : ''
                    }`}
                    onMouseEnter={() => setActiveCategoryId(cat.id)}
                    onClick={() => setActiveCategoryId(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mega-menu-right">
              <div className="mega-right-grid">
                <div className="mega-cat-list">
                  {megaMenuCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`mega-cat-item ${
                        cat.id === activeCategory.id ? 'is-active' : ''
                      }`}
                      onMouseEnter={() => setActiveCategoryId(cat.id)}
                      onClick={() => setActiveCategoryId(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <div className="mega-sublinks">
                  {activeCategory.items.map((sub) => (
                    <Link key={sub.title} href={sub.href}>
                      <a
                        className="mega-sublink"
                        onClick={() => setMegaOpen(false)}
                      >
                        <span>{sub.title}</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </a>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Full-Screen Gradient Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="mobile-drawer-inner">
            <form
              className="mobile-search-form"
              onSubmit={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                setSearchOpen(true);
              }}
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} className="mobile-search-icon" />
              <input
                type="search"
                placeholder="Search projects, skills, credentials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search portfolio"
              />
            </form>

            <nav className="mobile-nav-list">
              {links.map((item, idx) => (
                <Link key={item.title} href={item.link}>
                  <a
                    className={`mobile-nav-link ${idx === 0 ? 'is-active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.title}
                  </a>
                </Link>
              ))}
            </nav>

            <div className="mobile-drawer-divider" />

            <Link href="#contact">
              <a
                className="mobile-outline-cta"
                onClick={() => setMobileOpen(false)}
              >
                <span>CONTACT US</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </Link>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="etech-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search portfolio"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="search-modal-card">
            <div className="search-modal-header">
              <div className="search-input-wrap">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search projects (e.g. EtFruit, Hospital), skills, or credentials..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="doc-modal-close"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
            <div className="search-results-list">
              {filteredSearch.length > 0 ? (
                filteredSearch.map((item) => (
                  <Link key={item.title} href={item.href}>
                    <a
                      className="search-result-item"
                      onClick={() => setSearchOpen(false)}
                    >
                      <div>
                        <span className="search-result-cat">{item.category}</span>
                        <p className="search-result-title mb-0">{item.title}</p>
                      </div>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </a>
                  </Link>
                ))
              ) : (
                <p className="search-empty mb-0">
                  No matching items found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
