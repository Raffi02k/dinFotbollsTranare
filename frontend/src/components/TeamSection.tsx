import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const TeamSection: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section className="section-tinted" id="team">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="eyebrow-light">{t.team.eyebrow}</span>
            <h2 className="heading-light">{t.team.title}</h2>
          </div>
          <div className="team-header-right">
            <p className="subtext-light">{t.team.subtitle}</p>
            <Link to="/about" className="editorial-inline-link">
              <span>{t.team.cta}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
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
                  <div className="team-card__cred">
                    {creds[0]}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
