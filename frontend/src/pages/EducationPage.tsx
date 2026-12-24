import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

export const EducationPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].education;

  return (
    <>
      <PageMeta
        title={content.metaTitle}
        description={content.metaDesc}
        canonicalPath="/education"
      />

      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        image={siteConfig.images.pillarEducation}
        imageAlt={content.hero.title}
        ctaLabel={content.hero.ctaLabel}
        ctaPath={content.hero.ctaPath}
      />

      {/* Light Editorial Band: Coach & Club Education */}
      <section className="band-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">
                {content.clubSection.eyebrow}
              </span>
              <h2 className="display-h2">{content.clubSection.title}</h2>
            </div>
            <p className="subtext-light">{content.clubSection.subtitle}</p>
          </div>

          <div className="pedagogy-note">
            <h3 className="pedagogy-note__title">
              {content.clubSection.pedagogyHighlightTitle}
            </h3>
            <p className="pedagogy-note__desc">
              {content.clubSection.pedagogyHighlightDesc}
            </p>
          </div>

          <div className="spec-list">
            {content.clubSection.items.map((item, idx) => (
              <article key={item.title} className="spec-row">
                <span className="spec-row__tag">
                  {item.tag ?? String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="spec-row__title">{item.title}</h3>
                <p className="spec-row__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Charcoal Band: Camps & Clinics */}
      <section className="band-dark">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--dark">
                {content.campsSection.eyebrow}
              </span>
              <h2 className="display-h2">{content.campsSection.title}</h2>
            </div>
            <p className="subtext-dark">{content.campsSection.subtitle}</p>
          </div>

          <div className="spec-list spec-list--dark">
            {content.campsSection.items.map((item, idx) => (
              <article key={item.title} className="spec-row">
                <span className="spec-row__tag">
                  {item.tag ?? String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="spec-row__title">{item.title}</h3>
                <p className="spec-row__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
