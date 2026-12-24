import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '../content/siteContent';
import { useLanguage } from '../context/LanguageContext';

export const MethodologySection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const steps = t.methodology.steps;
  const activeStep = steps[activeIndex] ?? steps[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="band-dark" id="methodology">
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="eyebrow-mono eyebrow-mono--dark">
              {t.methodology.eyebrow}
            </span>
            <h2 className="display-h2">{t.methodology.title}</h2>
          </div>
          <p className="subtext-dark">{t.methodology.subtitle}</p>
        </div>

        <div className="method-editorial">
          {/* Left: Vertical Step Index with Thumbnails */}
          <div className="method-index" role="tablist" aria-label={t.methodology.title}>
            {steps.map((step, idx) => {
              const isActive = activeIndex === idx;
              const thumb =
                siteConfig.images.methodologySteps[idx] ?? siteConfig.images.pillarDevelopment;
              return (
                <button
                  key={step.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`method-index__btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <span className="method-index__left">
                    <span className="method-index__thumb" aria-hidden="true">
                      <img src={thumb} alt="" loading="lazy" />
                    </span>
                    <span className="method-index__code">{step.code}</span>
                    <span className="method-index__name">{step.title}</span>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* Right: Editorial Focus Spotlight Card with Step Photography */}
          <div className="method-focus-card" role="tabpanel">
            <div>
              <div className="method-focus-card__media">
                <img
                  src={
                    siteConfig.images.methodologySteps[activeIndex] ??
                    siteConfig.images.pillarDevelopment
                  }
                  alt={activeStep.title}
                  className="method-focus-card__img"
                  loading="lazy"
                />
              </div>
              <span className="method-focus-card__code">{activeStep.code}</span>
              <h3 className="method-focus-card__title">{activeStep.title}</h3>
              <p className="method-focus-card__desc">{activeStep.desc}</p>
            </div>

            <div className="method-focus-card__footer">
              <div className="method-pillars-inline">
                {t.methodology.foundations.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="method-nav-btns">
                <button
                  type="button"
                  className="method-nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous step"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  className="method-nav-btn"
                  onClick={handleNext}
                  aria-label="Next step"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="method-motto-bar">
          <span>{t.methodology.foundationsLabel}</span>
          <span>“{siteConfig.tikitakaMotto}”</span>
        </div>
      </div>
    </section>
  );
};
