import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

export const ScoutingPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].scouting;

  return (
    <>
      <PageMeta
        title={content.metaTitle}
        description={content.metaDesc}
        canonicalPath="/scouting"
      />

      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        image={siteConfig.images.pillarScouting}
        imageAlt={content.hero.title}
        ctaLabel={content.hero.ctaLabel}
        ctaPath={content.hero.ctaPath}
      />

      {/* Light Section: International Scouting Services */}
      <section className="section-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.scoutingSection.eyebrow}</span>
              <h2 className="heading-light">{content.scoutingSection.title}</h2>
            </div>
            <div>
              <p className="subtext-light">{content.scoutingSection.subtitle}</p>
              <div className="region-note">
                <Globe2 size={15} />
                <span>{content.scoutingSection.regionsNote}</span>
              </div>
            </div>
          </div>

          <div className="cards-grid-2">
            {content.scoutingSection.items.map((item) => (
              <article key={item.title} className="info-card-light">
                {item.tag && <span className="info-card-light__tag">{item.tag}</span>}
                <h3 className="info-card-light__title">{item.title}</h3>
                <p className="info-card-light__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Section: 4-Step Player Pathway */}
      <section className="section-dark">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-dark">{content.pathwaySection.eyebrow}</span>
              <h2 className="heading-dark">{content.pathwaySection.title}</h2>
            </div>
            <p className="subtext-dark">{content.pathwaySection.subtitle}</p>
          </div>

          <div className="pathway-grid">
            {content.pathwaySection.steps.map((item) => (
              <article key={item.step} className="method-step">
                <span className="method-step__code">{item.step}</span>
                <h3 className="method-step__title">{item.title}</h3>
                <p className="method-step__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Light Tinted Section: Scouting Team Spotlight */}
      <section className="section-tinted">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.teamSpotlight.eyebrow}</span>
              <h2 className="heading-light">{content.teamSpotlight.title}</h2>
            </div>
            <div className="team-header-right">
              <p className="subtext-light">{content.teamSpotlight.subtitle}</p>
              <Link to="/about" className="editorial-inline-link">
                <span>{content.teamSpotlight.ctaLabel}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="team-grid">
            {siteConfig.team.map((member) => (
              <article key={member.id} className="team-card">
                <div className="team-card__media">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-card__img"
                    loading="lazy"
                  />
                </div>
                <div className="team-card__body">
                  <span className="team-card__role">
                    {locale === 'sv' ? member.roleSv : member.roleEn}
                  </span>
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__summary">
                    {locale === 'sv' ? member.summarySv : member.summaryEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
