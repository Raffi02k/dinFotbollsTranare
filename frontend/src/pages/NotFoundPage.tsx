import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title={`404 | DFT – Din Fotbollstränare`}
        description={t.notFound.desc}
        canonicalPath="/404"
        noindex={true}
      />

      <section className="not-found-section">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container not-found-section__inner">
          <span className="eyebrow-mono eyebrow-mono--dark">{t.notFound.badge}</span>
          <div className="not-found-section__code">404</div>
          <h1 className="not-found-section__title">{t.notFound.title}</h1>
          <p className="not-found-section__desc">{t.notFound.desc}</p>

          <div className="not-found-section__actions">
            <Link to="/" className="btn btn--gold">
              <Home size={16} />
              <span>{t.notFound.homeBtn}</span>
            </Link>
            <button
              type="button"
              className="btn btn--outline-dark"
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={16} />
              <span>{t.notFound.backBtn}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
