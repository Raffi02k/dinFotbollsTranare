import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { HeroSection } from '../components/HeroSection';
import { ManifestoSection } from '../components/ManifestoSection';
import { PillarsSection } from '../components/PillarsSection';
import { MethodologySection } from '../components/MethodologySection';
import { TeamSection } from '../components/TeamSection';
import { ContactBanner } from '../components/ContactBanner';
import { useLanguage } from '../context/LanguageContext';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title={t.meta.homeTitle}
        description={t.meta.homeDesc}
        canonicalPath="/"
      />

      <HeroSection />
      <ManifestoSection />
      <PillarsSection />
      <MethodologySection />
      <TeamSection />
      <ContactBanner />
    </>
  );
};
