import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { useLanguage } from '../context/LanguageContext';

interface SubpagePlaceholderProps {
  pageKey: 'development' | 'scouting' | 'education' | 'about' | 'contact';
}

export const SubpagePlaceholder: React.FC<SubpagePlaceholderProps> = ({ pageKey }) => {
  const { t } = useLanguage();
  const pageData = t.placeholder.pages[pageKey];

  return (
    <>
      <PageMeta
        title={`${pageData.title} | DFT – Din Fotbollstränare`}
        description={pageData.subtitle}
        canonicalPath={`/${pageKey}`}
      />

      <section className="subpage-placeholder">
        <div className="container">
          <div className="subpage-placeholder__card">
            <span className="eyebrow-text">{t.placeholder.badge}</span>
            <h1 className="subpage-placeholder__title">{pageData.title}</h1>
            <p className="subpage-placeholder__subtitle">{pageData.subtitle}</p>

            <div className="subpage-placeholder__notice">
              <strong>{t.placeholder.noteTitle}</strong>
              <p>{t.placeholder.noteBody}</p>
            </div>

            <ul className="subpage-placeholder__list">
              {pageData.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="subpage-placeholder__actions">
              <Link to="/" className="btn btn--gold">
                <ArrowLeft size={16} />
                <span>{t.placeholder.backHome}</span>
              </Link>
              {pageKey !== 'contact' && (
                <Link to="/contact" className="btn btn--outline-dark">
                  <span>{t.placeholder.goContact}</span>
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
