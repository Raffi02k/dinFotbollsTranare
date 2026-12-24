import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { openCookieModal } from './CookieModal';

export const Footer: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand-block">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="footer__brand-link"
            >
              <span className="header__mark header__mark--lg" aria-hidden="true">
                DFT
              </span>
              <div>
                <h3 className="footer__brand-title">DIN FOTBOLLSTRÄNARE</h3>
                <span className="footer__brand-sub">{siteConfig.mantra}</span>
              </div>
            </Link>

            <p className="footer__desc">{t.footer.description}</p>
            <p className="footer__motto">“{siteConfig.tikitakaMotto}”</p>
          </div>

          {/* Navigation Column */}
          <div className="footer__col">
            <h4>{t.footer.navTitle}</h4>
            <ul className="footer__links">
              <li>
                <Link to="/">{locale === 'sv' ? 'Startsida' : 'Home'}</Link>
              </li>
              <li>
                <Link to="/development">{t.nav.development}</Link>
              </li>
              <li>
                <Link to="/scouting">{t.nav.scouting}</Link>
              </li>
              <li>
                <Link to="/education">{t.nav.education}</Link>
              </li>
              <li>
                <Link to="/about">{t.nav.about}</Link>
              </li>
              <li>
                <Link to="/contact">{t.nav.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer__col">
            <h4>{t.footer.contactTitle}</h4>
            <ul className="footer__links">
              <li className="footer__contact-item">
                <MapPin size={15} className="text-gold" />
                <span>{locale === 'sv' ? siteConfig.reachSv : siteConfig.reachEn}</span>
              </li>
              <li className="footer__contact-item">
                <Mail size={15} className="text-gold" />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li className="footer__contact-item">
                <Phone size={15} className="text-gold" />
                <a href={siteConfig.primaryPhoneHref}>{siteConfig.primaryPhone}</a>
              </li>
              <li className="footer__contact-item">
                <Phone size={15} className="text-gold" />
                <a href={siteConfig.secondaryPhoneHref}>{siteConfig.secondaryPhone}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Partners Strip */}
        <div className="footer__partners">
          <span className="footer__partners-label">{t.footer.partnersLabel}</span>
          <div className="footer__partners-list">
            {siteConfig.partners.map((partner) => (
              <span key={partner.name} className="footer__partner-item">
                {partner.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <div>
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
          <div className="footer__bottom-right">
            <button
              type="button"
              className="footer__cookie-btn"
              onClick={openCookieModal}
            >
              {t.footer.cookiesBtn}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
