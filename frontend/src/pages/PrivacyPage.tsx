import React from 'react';
import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { useLanguage } from '../context/LanguageContext';
import { legalTranslations } from '../i18n/legalTranslations';

export const PrivacyPage: React.FC = () => {
  const { locale } = useLanguage();
  return (
    <LegalDocumentLayout
      canonicalPath="/integritet"
      config={legalTranslations[locale].privacy}
    />
  );
};
