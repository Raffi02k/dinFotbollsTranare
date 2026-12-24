import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const ContactBanner: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section className="section-dark section-dark--cta" id="contact-cta">
      <div className="container">
        <div className="conversion-box">
          <div className="conversion-box__main">
            <span className="eyebrow-dark">{t.conversion.eyebrow}</span>
            <h2 className="conversion-box__title">{t.conversion.title}</h2>
            <p className="conversion-box__subtitle">{t.conversion.subtitle}</p>

            <div className="conversion-box__actions">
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

          <div className="conversion-box__aside">
            <div className="conversion-meta-block">
              <span className="conversion-meta-label">{t.conversion.directLabel}</span>
              <a href={`mailto:${siteConfig.email}`} className="conversion-meta-link">
                <Mail size={15} className="text-gold" />
                <span>{siteConfig.email}</span>
              </a>
              <a href={siteConfig.primaryPhoneHref} className="conversion-meta-link">
                <Phone size={15} className="text-gold" />
                <span>{siteConfig.primaryPhone}</span>
              </a>
              <a href={siteConfig.secondaryPhoneHref} className="conversion-meta-link">
                <Phone size={15} className="text-gold" />
                <span>{siteConfig.secondaryPhone}</span>
              </a>
            </div>

            <div className="conversion-meta-block">
              <span className="conversion-meta-label">{t.conversion.locationLabel}</span>
              <div className="conversion-meta-static">
                <MapPin size={15} className="text-gold" />
                <span>{locale === 'sv' ? siteConfig.reachSv : siteConfig.reachEn}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
