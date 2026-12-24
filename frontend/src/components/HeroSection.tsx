import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section className="hero-editorial" id="hero">
      <div className="hero-editorial__bg" aria-hidden="true">
        <img
          src={siteConfig.images.heroBg}
          alt="DFT football development session"
          className="hero-editorial__img"
          loading="eager"
        />
      </div>

      <div className="hero-editorial__scrim" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container hero-editorial__container">
        <div className="hero-editorial__grid">
          <div>
            <div className="hero-editorial__eyebrow">
              <span className="hero-editorial__rule" aria-hidden="true" />
              <span>{t.hero.proofLine}</span>
            </div>

            <h1 className="hero-editorial__title">
              {t.hero.titleLines.map((line, i) => (
                <span key={i} className="hero-editorial__title-line">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-editorial__right">
            <p className="hero-editorial__subtitle">{t.hero.subtitle}</p>

            <div>
              <Link to="/contact" className="btn btn--gold">
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <span className="hero-editorial__meta">
              {siteConfig.mantra} •{' '}
              {locale === 'sv' ? 'GÖTEBORG & INTERNATIONELLT' : 'GOTHENBURG & INTERNATIONAL'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
