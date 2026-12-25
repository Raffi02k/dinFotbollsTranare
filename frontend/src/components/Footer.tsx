import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { openCookieModal } from './CookieModal';
import { FlipText } from './FlipText';

export const Footer: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <footer className="footer-gold">
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container">
        <div className="footer-gold__top">
          {/* Single Brand Lockup with Hover State */}
          <div>
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="footer-gold__brand"
              aria-label={t.nav.homeAria}
            >
              <span className="footer-gold__logo-badge" aria-hidden="true">
                <img
                  src={siteConfig.brandLogo}
                  alt="DFT Logo"
                  className="footer-gold__logo-img"
                  loading="eager"
                />
              </span>
              <div className="footer-gold__brand-meta">
                <FlipText
                  label="DIN FOTBOLLSTRÄNARE"
                  className="footer-gold__brand-title"
                />
                <span className="eyebrow-mono eyebrow-mono--light">{siteConfig.mantra}</span>
              </div>
            </Link>

            <p className="footer-gold__desc">{t.footer.description}</p>
            <p className="eyebrow-mono eyebrow-mono--light">
              “{siteConfig.tikitakaMotto}”
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="footer-gold__col-title">{t.footer.navTitle}</h4>
            <ul className="footer-gold__links">
              <li>
                <Link to="/">
                  <FlipText label={locale === 'sv' ? 'Startsida' : 'Home'} />
                </Link>
              </li>
              <li>
                <Link to="/development">
                  <FlipText label={t.nav.development} />
                </Link>
              </li>
              <li>
                <Link to="/scouting">
                  <FlipText label={t.nav.scouting} />
                </Link>
              </li>
              <li>
                <Link to="/education">
                  <FlipText label={t.nav.education} />
                </Link>
              </li>
              <li>
                <Link to="/about">
                  <FlipText label={t.nav.about} />
                </Link>
              </li>
              <li>
                <Link to="/contact">
                  <FlipText label={t.nav.contact} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div>
            <h4 className="footer-gold__col-title">{t.footer.contactTitle}</h4>
            <ul className="footer-gold__links">
              <li>
                <span>{locale === 'sv' ? siteConfig.reachSv : siteConfig.reachEn}</span>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`}>
                  <FlipText label={siteConfig.email} />
                </a>
              </li>
              <li>
                <a href={siteConfig.primaryPhoneHref}>
                  <FlipText label={siteConfig.primaryPhone} />
                </a>
              </li>
              <li>
                <a href={siteConfig.secondaryPhoneHref}>
                  <FlipText label={siteConfig.secondaryPhone} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & FAQ Bar */}
        <div className="footer-gold__bottom">
          <div>
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
          <div className="footer-gold__bottom-right">
            <nav
              className="footer-gold__legal-links"
              aria-label={locale === 'sv' ? 'Juridik & FAQ' : 'Legal & FAQ'}
            >
              <Link to="/integritet">
                <FlipText label={t.footer.privacyLink} />
              </Link>
              <Link to="/tillganglighet">
                <FlipText label={t.footer.accessibilityLink} />
              </Link>
              <button
                type="button"
                className="footer-gold__cookie-btn"
                onClick={openCookieModal}
              >
                <FlipText label={t.footer.cookiesBtn} />
              </button>
              <Link to="/faq">
                <FlipText label={t.footer.faqLink} />
              </Link>
            </nav>

            <a
              href="https://mediamagnet.se"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-gold__mm-link"
              title={`${t.footer.builtBy} MediaMagnet`}
            >
              <span>{t.footer.builtBy}</span>
              <img
                src="/images/mediamagnet-logo.png"
                alt="MediaMagnet"
                className="footer-gold__mm-logo"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
