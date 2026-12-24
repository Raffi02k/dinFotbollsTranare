import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const cardImages = [
    siteConfig.images.glassDevelopment,
    siteConfig.images.glassScouting,
  ];
  const proofAvatars = [
    siteConfig.images.teamChrister,
    siteConfig.images.glassDevelopment,
    siteConfig.images.teamJessica,
  ];

  return (
    <section className="hero" id="hero">
      {/* Full-bleed action photography */}
      <div className="hero__bg" aria-hidden="true">
        <img
          src={siteConfig.images.heroBg}
          alt="DFT football development session"
          className="hero__image"
          loading="eager"
        />
      </div>

      {/* Subtle directional scrim: keeps 90% of photo sharp while ensuring legibility */}
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__container">
        {/* Left: Social proof + tight 3-line display headline + calm subtitle + gold pill CTA */}
        <div className="hero__left">
          <div className="hero__proof">
            <div className="hero__avatars" aria-hidden="true">
              {proofAvatars.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt=""
                  className="hero__avatar"
                />
              ))}
            </div>
            <span className="hero__proof-text">{t.hero.proofLine}</span>
          </div>

          <h1 className="hero__title">
            {t.hero.titleLines.map((line, i) => (
              <span key={i} className="hero__title-line">
                {line}
              </span>
            ))}
          </h1>

          <p className="hero__subtitle">{t.hero.subtitle}</p>

          <div className="hero__actions">
            <Link to="/contact" className="btn-hero-gold">
              <span>{t.hero.ctaPrimary}</span>
              <span className="btn-hero-gold__icon" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>

        {/* Right: Staggered floating glassmorphism cards (asymmetric Goalway layout) */}
        <div className="hero__cards">
          {t.hero.glassCards.map((card, index) => (
            <Link
              key={card.path}
              to={card.path}
              className={`hero-glass-card ${
                index === 0 ? 'hero-glass-card--top' : 'hero-glass-card--bottom'
              }`}
            >
              <img
                src={cardImages[index]}
                alt={card.title}
                className="hero-glass-card__thumb"
              />
              <div className="hero-glass-card__body">
                <h2 className="hero-glass-card__title">{card.title}</h2>
                <p className="hero-glass-card__desc">{card.desc}</p>
                <span className="hero-glass-card__link">
                  {card.linkLabel} <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
