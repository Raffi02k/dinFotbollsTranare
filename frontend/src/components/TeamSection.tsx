import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { FlipText } from './FlipText';
import { FounderSpread } from './FounderSpread';

export const TeamSection: React.FC = () => {
  const { locale, t } = useLanguage();
  const specialists = siteConfig.team.slice(1);

  return (
    <section className="band-light" id="team">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="eyebrow-mono eyebrow-mono--light">{t.team.eyebrow}</span>
            <h2 className="display-h2">{t.team.title}</h2>
          </div>
          <div>
            <p className="subtext-light">{t.team.subtitle}</p>
            <div style={{ marginTop: '14px' }}>
              <Link to="/about" className="role-link-text">
                <FlipText label={t.team.cta} />
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Founder Feature Spread */}
        <FounderSpread headingLevel="h3" />

        {/* International Specialists Duo */}
        <div className="team-duo-grid">
          {specialists.map((member, idx) => {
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
      </div>
    </section>
  );
};
