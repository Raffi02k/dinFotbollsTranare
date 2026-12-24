import React, { useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { MethodologySection } from '../components/MethodologySection';
import { ContactBanner } from '../components/ContactBanner';
import { FounderSpread } from '../components/FounderSpread';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

export const AboutPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].about;
  const [activeValueIdx, setActiveValueIdx] = useState<number>(0);
  const activeValue =
    content.valuesSection.values[activeValueIdx] ?? content.valuesSection.values[0];

  return (
    <>
      <PageMeta
        title={content.metaTitle}
        description={content.metaDesc}
        canonicalPath="/about"
      />

      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        image={siteConfig.images.heroBg}
        imageAlt={content.hero.title}
        ctaLabel={content.hero.ctaLabel}
        ctaPath={content.hero.ctaPath}
      />

      {/* Light Section: Founder Biography */}
      <section className="band-light">
        <div className="container">
          <FounderSpread headingLevel="h2" showDossier={true} />
        </div>
      </section>

      {/* Paper Band: Specialists & Core Values */}
      <section className="band-paper">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">{content.teamSection.eyebrow}</span>
              <h2 className="display-h2">{content.teamSection.title}</h2>
            </div>
            <p className="subtext-light">{content.teamSection.subtitle}</p>
          </div>

          <div className="team-duo-grid">
            {siteConfig.team.slice(1).map((member, idx) => {
              const role = locale === 'sv' ? member.roleSv : member.roleEn;
              const summary = locale === 'sv' ? member.summarySv : member.summaryEn;
              const creds = locale === 'sv' ? member.credentialsSv : member.credentialsEn;

              return (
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
                      <span className="founder-editorial__role">{role}</span>
                      <span className="team-duo-item__num">
                        {String(idx + 2).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="team-duo-item__name">{member.name}</h3>
                    <p className="team-duo-item__desc">{summary}</p>
                    <div className="team-duo-item__creds">
                      {creds.slice(0, 2).map((c) => (
                        <span key={c}>— {c}</span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 8 Core Identity Words – Creative Football Studio Showcase */}
          <div className="values-matrix">
            <img
              src={siteConfig.images.pillarScouting}
              alt=""
              className="values-matrix__bg"
              aria-hidden="true"
              loading="lazy"
            />
            <div className="values-matrix__scrim" aria-hidden="true" />
            <div className="grain-overlay" aria-hidden="true" />

            {/* Subtle tactical center-circle & pitch geometry watermark */}
            <svg
              className="values-matrix__pitch-svg"
              viewBox="0 0 360 240"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="240" cy="120" r="88" stroke="currentColor" strokeWidth="1" />
              <circle cx="240" cy="120" r="3.5" fill="currentColor" />
              <line x1="240" y1="0" x2="240" y2="240" stroke="currentColor" strokeWidth="1" />
              <rect x="16" y="16" width="328" height="208" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="values-matrix__inner">
              <div className="values-matrix__top">
                <div className="values-matrix__header">
                  <span className="eyebrow-mono eyebrow-mono--dark">
                    {content.valuesSection.eyebrow}
                  </span>
                  <h3 className="values-matrix__title">{content.valuesSection.title}</h3>
                </div>

                <div className="values-matrix__spotlight">
                  <div className="values-matrix__spotlight-meta">
                    <span>
                      {String(activeValueIdx + 1).padStart(2, '0')} / 08 • {activeValue.word}
                    </span>
                    <span>{siteConfig.mantra}</span>
                  </div>
                  <p className="values-matrix__spotlight-quote">“{activeValue.desc}”</p>
                </div>
              </div>

              <div
                className="values-matrix__grid"
                role="tablist"
                aria-label={content.valuesSection.title}
              >
                {content.valuesSection.values.map((item, idx) => {
                  const isActive = activeValueIdx === idx;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`values-matrix__cell ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveValueIdx(idx)}
                      onMouseEnter={() => setActiveValueIdx(idx)}
                      onFocus={() => setActiveValueIdx(idx)}
                    >
                      <span className="values-matrix__cell-top">
                        <span className="values-matrix__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="values-matrix__bar" aria-hidden="true" />
                      </span>
                      <span className="values-matrix__word">{item.word}</span>
                      <span className="values-matrix__desc">{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reused Methodology Section (Dark) */}
      <MethodologySection />

      {/* Light Editorial Band: Official Partners & Upcoming Media */}
      <section className="band-light" id="partners">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-mono eyebrow-mono--light">{content.partnersMediaSection.eyebrow}</span>
              <h2 className="display-h2">{content.partnersMediaSection.title}</h2>
            </div>
            <p className="subtext-light">{content.partnersMediaSection.subtitle}</p>
          </div>

          <div className="partners-showcase">
            {siteConfig.partners.map((partner, idx) => (
              <article key={partner.name} className="partner-card">
                <div className="partner-card__media">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="partner-card__img"
                    loading="lazy"
                  />
                  <div className="partner-card__scrim" aria-hidden="true" />
                  <div className="partner-card__top-meta">
                    <span className="partner-card__num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="partner-card__cat">
                      {locale === 'sv' ? partner.categorySv : partner.categoryEn}
                    </span>
                  </div>
                </div>

                <div className="partner-card__body">
                  <h3 className="partner-card__name">{partner.name}</h3>
                  <span className="partner-card__role">
                    {locale === 'sv' ? partner.roleSv : partner.roleEn}
                  </span>
                  <p className="partner-card__desc">
                    {locale === 'sv' ? partner.descSv : partner.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="partners-ecosystem">
            <span className="eyebrow-mono eyebrow-mono--light">
              {content.partnersMediaSection.extraCollaborationsLabel}
            </span>
            <div className="partners-ecosystem__grid">
              {content.partnersMediaSection.extraCollaborations.map((item, idx) => {
                const tagsSv = ['KLUBBUPPDRAG', 'PROFILSHOP', 'VIDEOANALYS'];
                const tagsEn = ['CLUB ASSIGNMENT', 'MERCH STORE', 'VIDEO PLATFORM'];
                const tag = (locale === 'sv' ? tagsSv : tagsEn)[idx] ?? `0${idx + 1}`;
                return (
                  <div key={item} className="partners-ecosystem__cell">
                    <span className="partners-ecosystem__tag">
                      0{idx + 1} • {tag}
                    </span>
                    <span className="partners-ecosystem__val">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pedagogy-note" style={{ marginTop: '40px', marginBottom: 0 }}>
            <span className="eyebrow-mono eyebrow-mono--light">{content.partnersMediaSection.mediaEyebrow}</span>
            <h3 className="pedagogy-note__title">
              {content.partnersMediaSection.mediaTitle}
            </h3>
            <p className="pedagogy-note__desc">
              {content.partnersMediaSection.mediaDesc}
            </p>
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
