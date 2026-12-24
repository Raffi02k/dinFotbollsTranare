import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = 'dft_cookie_preferences';

export function openCookieModal() {
  window.dispatchEvent(new CustomEvent('open-cookie-settings'));
}

export const CookieModal: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setPreferences(JSON.parse(saved));
      } catch {
        // ignore parse errors
      }
    }

    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-cookie-settings', handleOpen);
    return () => window.removeEventListener('open-cookie-settings', handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [isOpen]);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    setIsOpen(false);
  };

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allAccepted);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allAccepted));
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="cookie-backdrop"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
    >
      <div className="cookie-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cookie-modal__close"
          onClick={() => setIsOpen(false)}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h2 id="cookie-modal-title" className="cookie-modal__title">
          {t.cookies.title}
        </h2>
        <p className="cookie-modal__subtitle">{t.cookies.subtitle}</p>

        <div className="cookie-modal__options">
          <div className="cookie-option">
            <div className="cookie-option__content">
              <div className="cookie-option__title">{t.cookies.necessaryTitle}</div>
              <div className="cookie-option__desc">{t.cookies.necessaryDesc}</div>
            </div>
            <div className="cookie-toggle cookie-toggle--disabled">
              <div className="cookie-toggle__thumb cookie-toggle__thumb--active" />
            </div>
          </div>

          <div className="cookie-option">
            <div className="cookie-option__content">
              <div className="cookie-option__title">{t.cookies.analyticsTitle}</div>
              <div className="cookie-option__desc">{t.cookies.analyticsDesc}</div>
            </div>
            <button
              type="button"
              className={`cookie-toggle ${preferences.analytics ? 'is-active' : ''}`}
              onClick={() =>
                setPreferences((prev) => ({ ...prev, analytics: !prev.analytics }))
              }
              aria-pressed={preferences.analytics}
            >
              <div
                className={`cookie-toggle__thumb ${
                  preferences.analytics ? 'cookie-toggle__thumb--active' : ''
                }`}
              />
            </button>
          </div>

          <div className="cookie-option">
            <div className="cookie-option__content">
              <div className="cookie-option__title">{t.cookies.marketingTitle}</div>
              <div className="cookie-option__desc">{t.cookies.marketingDesc}</div>
            </div>
            <button
              type="button"
              className={`cookie-toggle ${preferences.marketing ? 'is-active' : ''}`}
              onClick={() =>
                setPreferences((prev) => ({ ...prev, marketing: !prev.marketing }))
              }
              aria-pressed={preferences.marketing}
            >
              <div
                className={`cookie-toggle__thumb ${
                  preferences.marketing ? 'cookie-toggle__thumb--active' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div className="cookie-modal__actions">
          <button
            type="button"
            className="cookie-btn cookie-btn--outline"
            onClick={handleAcceptAll}
          >
            {t.cookies.acceptAll}
          </button>
          <button
            type="button"
            className="cookie-btn cookie-btn--primary"
            onClick={handleSave}
          >
            {t.cookies.save}
          </button>
        </div>
      </div>
    </div>
  );
};
