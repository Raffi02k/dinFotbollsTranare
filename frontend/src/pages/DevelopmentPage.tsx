import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

export const DevelopmentPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].development;

  return (
    <>
      <PageMeta
        title={content.metaTitle}
        description={content.metaDesc}
        canonicalPath="/development"
      />

      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        image={siteConfig.images.pillarDevelopment}
        imageAlt={content.hero.title}
        ctaLabel={content.hero.ctaLabel}
        ctaPath={content.hero.ctaPath}
      />

      {/* Light Editorial Band: Player Development formats */}
      <section className="band-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">
                {content.trainingSection.eyebrow}
              </span>
              <h2 className="display-h2">{content.trainingSection.title}</h2>
            </div>
            <p className="subtext-light">{content.trainingSection.subtitle}</p>
          </div>

          <div className="spec-list">
            {content.trainingSection.items.map((item, idx) => {
              const photo =
                siteConfig.images.trainingFormats[idx] ?? siteConfig.images.pillarDevelopment;
              return (
                <article key={item.title} className="spec-row spec-row--with-media">
                  <div className="spec-row__media">
                    <img
                      src={photo}
                      alt={item.title}
                      className="spec-row__img"
                      loading="lazy"
                    />
                  </div>
                  <span className="spec-row__tag">
                    {item.tag ?? String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="spec-row__title">{item.title}</h3>
                  <p className="spec-row__desc">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Charcoal Band: DFT Performance (Data, Physics, Analysis, Mental) */}
      <section className="band-dark">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--dark">
                {content.performanceSection.eyebrow}
              </span>
              <h2 className="display-h2">{content.performanceSection.title}</h2>
            </div>
            <p className="subtext-dark">{content.performanceSection.subtitle}</p>
          </div>

          <div className="spec-list spec-list--dark">
            {content.performanceSection.items.map((item, idx) => (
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

      {/* Paper Band: Architectural Packages (5, 10, 20 sessions) */}
      <section className="band-paper">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">
                {content.packagesSection.eyebrow}
              </span>
              <h2 className="display-h2">{content.packagesSection.title}</h2>
            </div>
            <p className="subtext-light">{content.packagesSection.subtitle}</p>
          </div>

          <div className="packages-architectural">
            {content.packagesSection.packages.map((pkg, idx) => (
              <article
                key={pkg.id}
                className={`pkg-col ${idx === 1 ? 'pkg-col--featured' : ''}`}
              >
                <div>
                  <span className="pkg-col__badge">{pkg.badge}</span>
                  <h3 className="pkg-col__name">{pkg.name}</h3>
                  <p className="pkg-col__summary">{pkg.summary}</p>

                  <ul className="pkg-col__list">
                    {pkg.points.map((pt) => (
                      <li key={pt}>
                        <Check size={14} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?role=player&topic=${encodeURIComponent(pkg.name)}`}
                  className={idx === 1 ? 'btn btn--gold' : 'btn btn--outline-light'}
                >
                  <span>{pkg.cta}</span>
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
