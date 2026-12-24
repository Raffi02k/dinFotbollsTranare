import React from 'react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const ManifestoSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="band-light" id="manifesto">
      <div className="container">
        <div className="manifesto-grid">
          <div>
            <span className="eyebrow-mono eyebrow-mono--light">
              {t.manifesto.eyebrow}
            </span>
            <h2 className="display-h2">{t.manifesto.title}</h2>
          </div>

          <div>
            <p className="manifesto-copy__lead">{t.manifesto.lead}</p>
          </div>
        </div>

        <div className="manifesto-diptych">
          <figure className="diptych-frame diptych-frame--wide">
            <img
              src={siteConfig.images.glassDevelopment}
              alt="DFT Player Development on pitch"
              loading="lazy"
            />
          </figure>
          <figure className="diptych-frame diptych-frame--tall">
            <img
              src={siteConfig.images.glassScouting}
              alt="DFT International Scouting analysis"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="diptych-caption">
          <span>{t.manifesto.caption}</span>
          <span>{siteConfig.mantra}</span>
        </div>

        <div className="credential-strip">
          {t.trust.stats.map((stat, idx) => (
            <div key={stat.value} className="credential-item">
              <span className="credential-item__num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="credential-item__val">{stat.value}</span>
              <span className="credential-item__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
