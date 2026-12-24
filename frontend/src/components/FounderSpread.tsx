import React from 'react';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

interface FounderSpreadProps {
  headingLevel?: 'h2' | 'h3';
  showDossier?: boolean;
}

/**
 * Shared editorial spread for founder Christer Andersson, uniting his
 * educational leadership background with elite football credentials.
 */
export const FounderSpread: React.FC<FounderSpreadProps> = ({
  headingLevel = 'h3',
  showDossier = false,
}) => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].about.founderSection;
  const HeadingTag = headingLevel;

  return (
    <>
      <article className="founder-editorial">
        <div className="founder-editorial__frame">
          <img
            src={siteConfig.images.teamChrister}
            alt={content.title}
            className="founder-editorial__img"
            loading="lazy"
          />
        </div>

        <div>
          <span className="founder-editorial__role">{content.eyebrow}</span>
          <HeadingTag className="founder-editorial__name">{content.title}</HeadingTag>
          <p className="founder-editorial__lead">{content.lead}</p>
          <p className="founder-editorial__summary">{content.body}</p>

          <div className="founder-highlights">
            {content.highlights.map((item) => (
              <div key={item.value} className="founder-highlight-item">
                <span className="founder-highlight-item__val">{item.value}</span>
                <span className="founder-highlight-item__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </article>

      {showDossier && (
        <div className="founder-dossier">
          <span className="eyebrow-mono eyebrow-mono--light">
            {content.credentialsTitle}
          </span>
          <div className="spec-list">
            {content.credentials.map((cred) => (
              <article key={cred.tag} className="spec-row">
                <span className="spec-row__tag">{cred.tag}</span>
                <h3 className="spec-row__title">{cred.title}</h3>
                <p className="spec-row__desc">{cred.detail}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
