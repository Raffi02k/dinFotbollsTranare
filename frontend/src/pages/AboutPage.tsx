import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { MethodologySection } from '../components/MethodologySection';
import { ContactBanner } from '../components/ContactBanner';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

export const AboutPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].about;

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
      <section className="section-light">
        <div className="container">
          <div className="founder-split">
            <div className="founder-split__media">
              <img
                src={siteConfig.images.teamChrister}
                alt="Christer Andersson"
                className="founder-split__img"
              />
            </div>

            <div className="founder-split__content">
              <span className="eyebrow-light">{content.founderSection.eyebrow}</span>
              <h2 className="heading-light">{content.founderSection.title}</h2>
              <p className="founder-split__lead">{content.founderSection.lead}</p>
              <p className="founder-split__body">{content.founderSection.body}</p>

              <div className="founder-creds">
                <span className="founder-creds__title">
                  {content.founderSection.credentialsTitle}
                </span>
                <ul className="founder-creds__list">
                  {content.founderSection.credentials.map((cred) => (
                    <li key={cred}>
                      <CheckCircle2 size={16} className="text-gold" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Tinted Section: Full Team & Core Values */}
      <section className="section-tinted">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.teamSection.eyebrow}</span>
              <h2 className="heading-light">{content.teamSection.title}</h2>
            </div>
            <p className="subtext-light">{content.teamSection.subtitle}</p>
          </div>

          <div className="team-grid">
            {siteConfig.team.map((member) => {
              const role = locale === 'sv' ? member.roleSv : member.roleEn;
              const summary = locale === 'sv' ? member.summarySv : member.summaryEn;
              const creds = locale === 'sv' ? member.credentialsSv : member.credentialsEn;

              return (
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
                    <span className="team-card__role">{role}</span>
                    <h3 className="team-card__name">{member.name}</h3>
                    <p className="team-card__summary">{summary}</p>
                    <ul className="team-card__cred-list">
                      {creds.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 8 Core Identity Words */}
          <div className="values-block">
            <span className="eyebrow-light">{content.valuesSection.eyebrow}</span>
            <h3 className="values-block__title">{content.valuesSection.title}</h3>
            <div className="values-grid">
              {content.valuesSection.values.map((val) => (
                <div key={val} className="value-pill">
                  {val}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reused Methodology Section (Dark) */}
      <MethodologySection />

      {/* Light Section: Official Partners & Upcoming Media */}
      <section className="section-light">
        <div className="container">
          <div className="editorial-header">
            <div>
              <span className="eyebrow-light">{content.partnersMediaSection.eyebrow}</span>
              <h2 className="heading-light">{content.partnersMediaSection.title}</h2>
            </div>
            <p className="subtext-light">{content.partnersMediaSection.subtitle}</p>
          </div>

          <div className="partners-detail-grid">
            {siteConfig.partners.map((partner) => (
              <div key={partner.name} className="partner-detail-card">
                <h3 className="partner-detail-card__name">{partner.name}</h3>
                <p className="partner-detail-card__role">
                  {locale === 'sv' ? partner.roleSv : partner.roleEn}
                </p>
              </div>
            ))}
          </div>

          <div className="partners-extra-row">
            <span className="partners-extra-row__label">
              {content.partnersMediaSection.extraCollaborationsLabel}
            </span>
            <div className="partners-extra-row__items">
              {content.partnersMediaSection.extraCollaborations.map((item) => (
                <span key={item} className="partners-extra-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="media-preview-box">
            <span className="eyebrow-dark">{content.partnersMediaSection.mediaEyebrow}</span>
            <h3 className="media-preview-box__title">
              {content.partnersMediaSection.mediaTitle}
            </h3>
            <p className="media-preview-box__desc">
              {content.partnersMediaSection.mediaDesc}
            </p>
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
