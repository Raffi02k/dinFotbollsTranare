import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useLanguage } from '../context/LanguageContext';
import { legalTranslations } from '../i18n/legalTranslations';
import { siteConfig } from '../content/siteContent';

export const FaqPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = legalTranslations[locale].faq;
  const [openKey, setOpenKey] = useState<string>('0-0');

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? '' : key));
  };

  return (
    <>
      <PageMeta
        title={content.metaTitle}
        description={content.metaDesc}
        canonicalPath="/faq"
      />

      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        image={siteConfig.images.pillarEducation}
        imageAlt={content.hero.title}
      />

      <section className="band-light">
        <div className="container">
          <div className="faq-sections">
            {content.categories.map((category, catIdx) => (
              <div key={category.tag} className="faq-category">
                <div className="faq-category__head">
                  <span className="eyebrow-mono eyebrow-mono--light">{category.tag}</span>
                  <h2 className="faq-category__title">{category.title}</h2>
                </div>

                <div className="faq-accordion">
                  {category.items.map((item, itemIdx) => {
                    const key = `${catIdx}-${itemIdx}`;
                    const isOpen = openKey === key;

                    return (
                      <article
                        key={item.question}
                        className={`faq-item ${isOpen ? 'is-open' : ''}`}
                      >
                        <button
                          type="button"
                          className="faq-item__trigger"
                          onClick={() => toggleItem(key)}
                          aria-expanded={isOpen}
                        >
                          <span className="faq-item__num">
                            {String(itemIdx + 1).padStart(2, '0')}
                          </span>
                          <span className="faq-item__question">{item.question}</span>
                          <span className="faq-item__icon" aria-hidden="true">
                            {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="faq-item__answer">
                            <p>{item.answer}</p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
};
