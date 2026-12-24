import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { FlipText } from './FlipText';

export const Header: React.FC = () => {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      if (mobileMenuOpen) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY < 50) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY;
      if (Math.abs(diff) > 6) {
        if (diff > 0 && currentScrollY > 75) {
          setHeaderVisible(false);
        } else if (diff < 0) {
          setHeaderVisible(true);
        }
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHeaderVisible(true);
    setScrolled(window.scrollY > 40);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t.nav.development, path: '/development' },
    { label: t.nav.scouting, path: '/scouting' },
    { label: t.nav.education, path: '/education' },
    { label: t.nav.about, path: '/about' },
  ];

  return (
    <>
      <header
        className={`header ${scrolled || !isHome ? 'header--scrolled' : ''} ${
          !headerVisible && !mobileMenuOpen ? 'header--hidden' : ''
        }`}
      >
        <div className="container header__inner">
          {/* Official DFT Crest Logo with Editorial Flip Hover */}
          <Link to="/" className="header__brand" aria-label={t.nav.homeAria}>
            <img
              src={siteConfig.brandLogo}
              alt=""
              className="header__logo-img"
              aria-hidden="true"
            />
            <FlipText label="DIN FOTBOLLSTRÄNARE" className="header__brand-title" />
          </Link>

          {/* Clean 4-item Desktop Nav with Editorial Flip */}
          <nav className="header__nav" aria-label="Huvudnavigation">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`header__nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <FlipText label={item.label} />
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher & Single Pill CTA */}
          <div className="header__actions">
            <div
              className="lang-switch"
              data-locale={locale}
              role="group"
              aria-label="Language switcher"
            >
              <span className="lang-switch__slider" aria-hidden="true" />
              <button
                type="button"
                className={`lang-switch__btn ${locale === 'sv' ? 'is-active' : ''}`}
                onClick={() => setLocale('sv')}
                aria-pressed={locale === 'sv'}
              >
                <FlipText label="SV" />
              </button>
              <button
                type="button"
                className={`lang-switch__btn ${locale === 'en' ? 'is-active' : ''}`}
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
              >
                <FlipText label="EN" />
              </button>
            </div>

            <Link to="/contact" className="btn-pill-nav header__cta-btn">
              <span>{t.nav.cta}</span>
            </Link>

            <button
              type="button"
              className="header__menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
        <div className="mobile-nav__links">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`mobile-nav__link ${isActive ? 'is-active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className={`mobile-nav__link ${location.pathname === '/contact' ? 'is-active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.nav.contact}
          </Link>
        </div>

        <div className="mobile-nav__footer">
          <div
            className="lang-switch lang-switch--mobile"
            data-locale={locale}
            role="group"
            aria-label="Language switcher"
          >
            <span className="lang-switch__slider" aria-hidden="true" />
            <button
              type="button"
              className={`lang-switch__btn ${locale === 'sv' ? 'is-active' : ''}`}
              onClick={() => setLocale('sv')}
            >
              Svenska (SV)
            </button>
            <button
              type="button"
              className={`lang-switch__btn ${locale === 'en' ? 'is-active' : ''}`}
              onClick={() => setLocale('en')}
            >
              English (EN)
            </button>
          </div>

          <Link
            to="/contact"
            className="btn btn--gold"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </>
  );
};
