import React, { useState } from 'react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const MethodologySection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className="section-dark" id="methodology">
      <div className="container">
        <div className="editorial-header editorial-header--dark">
          <div>
            <span className="eyebrow-dark">{t.methodology.eyebrow}</span>
            <h2 className="heading-dark">{t.methodology.title}</h2>
          </div>
          <p className="subtext-dark">{t.methodology.subtitle}</p>
        </div>

        {/* 5-Step SEE -> THINK -> ACT -> reTHINK -> LEARN */}
        <div className="methodology-grid">
          {t.methodology.steps.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={step.code}
                type="button"
                className={`method-step ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <span className="method-step__code">{step.code}</span>
                <h3 className="method-step__title">{step.title}</h3>
                <p className="method-step__desc">{step.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Four Foundations + TikiTaka Motto */}
        <div className="methodology-footer">
          <div className="methodology-foundations">
            <span className="methodology-foundations__label">
              {t.methodology.foundationsLabel}
            </span>
            <div className="methodology-foundations__items">
              {t.methodology.foundations.map((item) => (
                <span key={item} className="foundation-item">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="methodology-motto">“{siteConfig.tikitakaMotto}”</p>
        </div>
      </div>
    </section>
  );
};
