import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { ContactBanner } from '../components/ContactBanner';
import { FlipText } from '../components/FlipText';
import { FounderSpread } from '../components/FounderSpread';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

export const ScoutingPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].scouting;
  const specialists = siteConfig.team.slice(1);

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

      {/* Light Editorial Band: International Scouting Services */}
      <section className="band-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">
                {content.scoutingSection.eyebrow}
              </span>
              <h2 className="display-h2">{content.scoutingSection.title}</h2>
            </div>
            <div>
              <p className="subtext-light">{content.scoutingSection.subtitle}</p>
              <div className="region-note">
                <Globe2 size={15} />
                <span>{content.scoutingSection.regionsNote}</span>
              </div>
            </div>
          </div>

          <div className="spec-list">
            {content.scoutingSection.items.map((item, idx) => (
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

      {/* Dark Charcoal Band: 4-Step Player Pathway */}
      <section className="band-dark">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--dark">
                {content.pathwaySection.eyebrow}
              </span>
              <h2 className="display-h2">{content.pathwaySection.title}</h2>
            </div>
            <p className="subtext-dark">{content.pathwaySection.subtitle}</p>
          </div>

          <div className="spec-list spec-list--dark">
            {content.pathwaySection.steps.map((item) => (
              <article key={item.step} className="spec-row">
                <span className="spec-row__tag">{item.step}</span>
                <h3 className="spec-row__title">{item.title}</h3>
                <p className="spec-row__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Paper Band: Scouting Team Spotlight */}
      <section className="band-paper">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">
                {content.teamSpotlight.eyebrow}
              </span>
              <h2 className="display-h2">{content.teamSpotlight.title}</h2>
            </div>
            <div>
              <p className="subtext-light">{content.teamSpotlight.subtitle}</p>
              <div style={{ marginTop: '14px' }}>
                <Link to="/about" className="role-link-text">
                  <FlipText label={content.teamSpotlight.ctaLabel} />
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <FounderSpread headingLevel="h3" />

          <div className="team-duo-grid">
            {specialists.map((member, idx) => (
              <article key={member.id} className="team-duo-item">
                <div className="team-duo-item__media">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-duo-item__img"
                    loading="lazy"
                  />
                </div>
                <div className="team-duo-item__body">
                  <div className="team-duo-item__meta-row">
                    <span className="founder-editorial__role">
                      {locale === 'sv' ? member.roleSv : member.roleEn}
                    </span>
                    <span className="team-duo-item__num">
                      {String(idx + 2).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="team-duo-item__name">{member.name}</h3>
                  <p className="team-duo-item__desc">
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
