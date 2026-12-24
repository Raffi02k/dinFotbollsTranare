import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaPath?: string;
}

export const SubpageHero: React.FC<SubpageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  ctaLabel,
  ctaPath,
}) => {
  return (
    <section className="subhero">
      <div className="subhero__bg" aria-hidden="true">
        <img src={image} alt={imageAlt} className="subhero__img" loading="eager" />
      </div>
      <div className="subhero__scrim" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container subhero__container">
        <div>
          <span className="eyebrow-mono eyebrow-mono--dark">{eyebrow}</span>
          <h1 className="subhero__title">{title}</h1>
          <p className="subhero__subtitle">{subtitle}</p>

          {ctaLabel && ctaPath && (
            <div className="subhero__actions">
              <Link to={ctaPath} className="btn btn--gold">
                <span>{ctaLabel}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
