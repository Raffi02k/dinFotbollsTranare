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

      {/* Light Section: Coach & Club Education */}
      <section className="section-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.clubSection.eyebrow}</span>
              <h2 className="heading-light">{content.clubSection.title}</h2>
            </div>
            <p className="subtext-light">{content.clubSection.subtitle}</p>
          </div>

          <div className="pedagogy-callout">
            <h3 className="pedagogy-callout__title">
              {content.clubSection.pedagogyHighlightTitle}
            </h3>
            <p className="pedagogy-callout__desc">
              {content.clubSection.pedagogyHighlightDesc}
            </p>
          </div>

          <div className="cards-grid-2">
            {content.clubSection.items.map((item) => (
              <article key={item.title} className="info-card-light">
                {item.tag && <span className="info-card-light__tag">{item.tag}</span>}
                <h3 className="info-card-light__title">{item.title}</h3>
                <p className="info-card-light__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Section: Camps & Clinics */}
      <section className="section-dark">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-dark">{content.campsSection.eyebrow}</span>
              <h2 className="heading-dark">{content.campsSection.title}</h2>
            </div>
            <p className="subtext-dark">{content.campsSection.subtitle}</p>
          </div>

          <div className="cards-grid-2">
            {content.campsSection.items.map((item) => (
              <article key={item.title} className="info-card-dark">
                {item.tag && <span className="info-card-dark__tag">{item.tag}</span>}
                <h3 className="info-card-dark__title">{item.title}</h3>
                <p className="info-card-dark__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
