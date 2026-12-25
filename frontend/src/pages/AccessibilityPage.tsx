import React from 'react';
import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { useLanguage } from '../context/LanguageContext';
import { legalTranslations } from '../i18n/legalTranslations';

export const AccessibilityPage: React.FC = () => {
  const { locale } = useLanguage();
  return (
    <LegalDocumentLayout
      canonicalPath="/tillganglighet"
      config={legalTranslations[locale].accessibility}
    />
  );
};
