import React from 'react';
import { PageMeta } from './PageMeta';
import { SubpageHero } from './SubpageHero';
import { ContactBanner } from './ContactBanner';
import { LegalDocConfig } from '../i18n/legalTranslations';
import { siteConfig } from '../content/siteContent';

interface LegalDocumentLayoutProps {
  canonicalPath: string;
  config: LegalDocConfig;
}

/**
 * Shared editorial layout for DFT legal & compliance pages (/integritet, /tillganglighet),
 * reusing Demo 2 light/paper/spec-row rhythms.
 */
export const LegalDocumentLayout: React.FC<LegalDocumentLayoutProps> = ({
  canonicalPath,
  config,
}) => {
  return (
    <>
      <PageMeta
        title={config.metaTitle}
        description={config.metaDesc}
        canonicalPath={canonicalPath}
      />

      <SubpageHero
        eyebrow={config.hero.eyebrow}
        title={config.hero.title}
        subtitle={config.hero.subtitle}
        image={siteConfig.images.contactHero}
        imageAlt={config.hero.title}
      />

      {/* Key Summary Strip */}
      <section className="band-paper">
        <div className="container">
          <div className="legal-overview-grid">
            {config.overview.map((item, idx) => (
              <div key={item.label} className="legal-overview-cell">
                <span className="legal-overview-cell__num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="legal-overview-cell__label">{item.label}</span>
                <span className="legal-overview-cell__val">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Light / Paper Specification Bands */}
      {config.sections.map((section, idx) => (
        <section
          key={section.title}
          className={idx % 2 === 0 ? 'band-light' : 'band-paper'}
        >
          <div className="container">
            <div className="editorial-header">
              <div>
                <span className="eyebrow-mono eyebrow-mono--light">
                  {section.eyebrow}
                </span>
                <h2 className="display-h2">{section.title}</h2>
              </div>
              <p className="subtext-light">{section.subtitle}</p>
            </div>

            <div className="spec-list">
              {section.items.map((item) => (
                <article key={item.title} className="spec-row">
                  <span className="spec-row__tag">{item.tag}</span>
                  <h3 className="spec-row__title">{item.title}</h3>
                  <p className="spec-row__desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <ContactBanner />
    </>
  );
};
