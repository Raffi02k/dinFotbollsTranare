import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const ContactBanner: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section className="band-dark band-dark--conversion" id="contact-cta">
      <img
        src={siteConfig.images.contactHero}
        alt=""
        className="conversion-bg"
        aria-hidden="true"
        loading="lazy"
      />
      <div className="conversion-scrim" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container">
        <div className="conversion-editorial">
          <div>
            <span className="eyebrow-mono eyebrow-mono--dark">
              {t.conversion.eyebrow}
            </span>
            <h2 className="display-h2">{t.conversion.title}</h2>
            <p className="subtext-dark">{t.conversion.subtitle}</p>

            <div className="conversion-editorial__actions">
              <Link to="/contact" className="btn btn--gold">
                <span>{t.conversion.ctaPrimary}</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <MessageCircle size={16} />
                <span>{t.conversion.ctaSecondary}</span>
              </a>
            </div>
          </div>

          <aside className="conversion-editorial__aside">
            <div className="conversion-editorial__meta">
              <span className="conversion-editorial__label">{t.conversion.directLabel}</span>
              <a href={`mailto:${siteConfig.email}`} className="conversion-editorial__val">
                <Mail size={14} className="text-gold" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a href={siteConfig.primaryPhoneHref} className="conversion-editorial__val">
                <Phone size={14} className="text-gold" aria-hidden="true" />
                <span>{siteConfig.primaryPhone}</span>
              </a>
              <a href={siteConfig.secondaryPhoneHref} className="conversion-editorial__val">
                <Phone size={14} className="text-gold" aria-hidden="true" />
                <span>{siteConfig.secondaryPhone}</span>
              </a>
            </div>

            <div className="conversion-editorial__meta">
              <span className="conversion-editorial__label">{t.conversion.locationLabel}</span>
              <span className="conversion-editorial__val conversion-editorial__val--static">
                <MapPin size={14} className="text-gold" aria-hidden="true" />
                <span>{locale === 'sv' ? siteConfig.reachSv : siteConfig.reachEn}</span>
              </span>
            </div>
          </aside>
        </div>

        {/* Visual Official Partners Grid matching /about */}
        <div className="partners-editorial-strip">
          <div className="partners-editorial-strip__head">
            <span className="eyebrow-mono eyebrow-mono--dark">{t.trust.partnersLabel}</span>
            <Link to="/about#partners" className="partners-editorial-strip__link">
              <span>{locale === 'sv' ? 'Se hela ekosystemet' : 'Explore ecosystem'}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="partners-band-grid">
            {siteConfig.partners.map((partner, idx) => (
              <Link
                key={partner.name}
                to="/about#partners"
                className="partner-tile"
              >
                <div className="partner-tile__thumb">
                  <img src={partner.image} alt="" loading="lazy" aria-hidden="true" />
                </div>
                <div className="partner-tile__body">
                  <span className="partner-tile__meta">
                    {String(idx + 1).padStart(2, '0')} •{' '}
                    {locale === 'sv' ? partner.categorySv : partner.categoryEn}
                  </span>
                  <span className="partner-tile__name">{partner.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
