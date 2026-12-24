import React from 'react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const TrustBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="trust-bar" aria-label="DFT Credentials and Partners">
      <div className="container">
        <div className="trust-bar__stats">
          {t.trust.stats.map((stat) => (
            <div key={stat.value} className="trust-bar__stat">
              <span className="trust-bar__value">{stat.value}</span>
              <span className="trust-bar__label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="trust-bar__partners">
          <span className="trust-bar__partners-label">{t.trust.partnersLabel}</span>
          <div className="trust-bar__partner-list">
            {siteConfig.partners.map((partner) => (
              <span key={partner.name} className="trust-bar__partner">
                {partner.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
