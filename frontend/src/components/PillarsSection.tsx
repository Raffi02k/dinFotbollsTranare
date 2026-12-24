import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { FlipText } from './FlipText';

export const PillarsSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const cardImages: Record<string, string> = {
    development: siteConfig.images.pillarDevelopment,
    scouting: siteConfig.images.pillarScouting,
    education: siteConfig.images.pillarEducation,
  };

  const activeCard = t.pillars.cards[activeIndex] ?? t.pillars.cards[0];

  return (
    <section className="band-paper" id="pillars">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="eyebrow-mono eyebrow-mono--light">
              {t.pillars.eyebrow}
            </span>
            <h2 className="display-h2">{t.pillars.title}</h2>
          </div>
          <p className="subtext-light">{t.pillars.subtitle}</p>
        </div>

        <div className="pillars-editorial">
          {/* Interactive Index List */}
          <div className="pillar-list">
            {t.pillars.cards.map((card, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={card.id}
                  to={card.path}
                  className={`pillar-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                >
                  <div className="pillar-row__index">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="pillar-row__title">{card.title}</h3>
                    <p className="pillar-row__sub">{card.desc}</p>
                  </div>
                  <ArrowRight size={18} className="pillar-row__arrow" aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          {/* Live Editorial Photography Preview Frame */}
          <div className="pillar-preview">
            <Link to={activeCard.path} className="pillar-preview__media">
              <img
                src={cardImages[activeCard.id]}
                alt={activeCard.title}
                className="pillar-preview__img"
                loading="lazy"
              />
            </Link>
            <div className="pillar-preview__meta">
              <span>{activeCard.tag}</span>
              <Link to={activeCard.path} className="pillar-preview__cta">
                <FlipText label={activeCard.cta} />
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <p className="pillar-preview__desc">{activeCard.desc}</p>
          </div>
        </div>

        {/* Audience Quick-Path Strip */}
        <div className="role-bar-minimal">
          <span className="role-bar-minimal__label">{t.pillars.roleBarLabel}</span>
          <div className="role-bar-minimal__links">
            {t.pillars.roles.map((role) => (
              <Link
                key={role.id}
                to={`/contact?role=${role.id}`}
                className="role-link-text"
              >
                <FlipText label={role.label} />
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
