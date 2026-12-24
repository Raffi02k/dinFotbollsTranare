import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const PillarsSection: React.FC = () => {
  const { t } = useLanguage();

  const cardImages: Record<string, string> = {
    development: siteConfig.images.pillarDevelopment,
    scouting: siteConfig.images.pillarScouting,
    education: siteConfig.images.pillarEducation,
  };

  return (
    <section className="section-light" id="pillars">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="eyebrow-light">{t.pillars.eyebrow}</span>
            <h2 className="heading-light">{t.pillars.title}</h2>
          </div>
          <p className="subtext-light">{t.pillars.subtitle}</p>
        </div>

        <div className="pillars-grid">
          {t.pillars.cards.map((card) => (
            <Link key={card.id} to={card.path} className="pillar-card">
              <div className="pillar-card__media">
                <img
                  src={cardImages[card.id]}
                  alt={card.title}
                  className="pillar-card__img"
                  loading="lazy"
                />
              </div>
              <div className="pillar-card__content">
                <span className="pillar-card__tag">{card.tag}</span>
                <h3 className="pillar-card__title">{card.title}</h3>
                <p className="pillar-card__desc">{card.desc}</p>
                <span className="pillar-card__cta">
                  <span>{card.cta}</span>
                  <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Audience Quick-Path Strip */}
        <div className="role-strip">
          <span className="role-strip__label">{t.pillars.roleBarLabel}</span>
          <div className="role-strip__pills">
            {t.pillars.roles.map((role) => (
              <Link
                key={role.id}
                to={`/contact?role=${role.id}`}
                className="role-pill"
              >
                <span>{role.label}</span>
                <ArrowRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
