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

      {/* Light Section: Player Development formats */}
      <section className="section-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.trainingSection.eyebrow}</span>
              <h2 className="heading-light">{content.trainingSection.title}</h2>
            </div>
            <p className="subtext-light">{content.trainingSection.subtitle}</p>
          </div>

          <div className="cards-grid-3">
            {content.trainingSection.items.map((item) => (
              <article key={item.title} className="info-card-light">
                {item.tag && <span className="info-card-light__tag">{item.tag}</span>}
                <h3 className="info-card-light__title">{item.title}</h3>
                <p className="info-card-light__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Section: DFT Performance (Data, Physics, Analysis, Mental) */}
      <section className="section-dark">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-dark">{content.performanceSection.eyebrow}</span>
              <h2 className="heading-dark">{content.performanceSection.title}</h2>
            </div>
            <p className="subtext-dark">{content.performanceSection.subtitle}</p>
          </div>

          <div className="cards-grid-2">
            {content.performanceSection.items.map((item) => (
              <article key={item.title} className="info-card-dark">
                {item.tag && <span className="info-card-dark__tag">{item.tag}</span>}
                <h3 className="info-card-dark__title">{item.title}</h3>
                <p className="info-card-dark__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Light Tinted Section: Packages (5, 10, 20 sessions) */}
      <section className="section-tinted">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.packagesSection.eyebrow}</span>
              <h2 className="heading-light">{content.packagesSection.title}</h2>
            </div>
            <p className="subtext-light">{content.packagesSection.subtitle}</p>
          </div>

          <div className="packages-grid">
            {content.packagesSection.packages.map((pkg, idx) => (
              <article
                key={pkg.id}
                className={`package-card ${idx === 1 ? 'package-card--featured' : ''}`}
              >
                <span className="package-card__badge">{pkg.badge}</span>
                <h3 className="package-card__name">{pkg.name}</h3>
                <p className="package-card__summary">{pkg.summary}</p>

                <ul className="package-card__list">
                  {pkg.points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} className="package-card__check" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?role=player&topic=${encodeURIComponent(pkg.name)}`}
                  className={idx === 1 ? 'btn btn--gold' : 'btn package-card__btn-outline'}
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
