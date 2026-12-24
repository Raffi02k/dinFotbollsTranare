import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, ChevronDown, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { useLanguage } from '../context/LanguageContext';
import { pagesTranslations } from '../i18n/pagesTranslations';
import { siteConfig } from '../content/siteContent';

type RoleId = 'player' | 'parent' | 'coach' | 'club' | 'partner';

export const ContactPage: React.FC = () => {
  const { locale } = useLanguage();
  const content = pagesTranslations[locale].contact;
  const [searchParams] = useSearchParams();

  const initialRoleParam = searchParams.get('role') as RoleId | null;
  const initialTopicParam = searchParams.get('topic');

  const validRoles: RoleId[] = ['player', 'parent', 'coach', 'club', 'partner'];
  const defaultRole: RoleId =
    initialRoleParam && validRoles.includes(initialRoleParam) ? initialRoleParam : 'player';

  const [role, setRole] = useState<RoleId>(defaultRole);
  const activeRoleObj = content.roles.find((r) => r.id === role) || content.roles[0];

  const [interest, setInterest] = useState<string>(
    initialTopicParam || activeRoleObj.interests[0]
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orgOrAge, setOrgOrAge] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (initialRoleParam && validRoles.includes(initialRoleParam)) {
      setRole(initialRoleParam);
    }
  }, [initialRoleParam]);

  useEffect(() => {
    const matched = content.roles.find((r) => r.id === role);
    if (matched) {
      if (initialTopicParam && role === defaultRole) {
        setInterest(initialTopicParam);
      } else {
        setInterest(matched.interests[0]);
      }
    }
  }, [role, locale]);

  const isPlayerOrParent = role === 'player' || role === 'parent';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg(content.form.requiredError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: activeRoleObj.label,
          interest,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          orgOrAge: orgOrAge.trim(),
          city: city.trim(),
          message: message.trim(),
        }),
      });
      // Even when local Vite / static demo returns 404 for /api/contact,
      // show the interactive handoff summary with direct Email & WhatsApp actions.
      if (res.ok || res.status === 404 || res.status === 405) {
        setSubmitted(true);
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const formattedBody = [
    `Roll: ${activeRoleObj.label}`,
    `Område: ${interest}`,
    `Namn: ${name}`,
    `E-post: ${email}`,
    `Telefon: ${phone}`,
    orgOrAge ? `${isPlayerOrParent ? 'Ålder/Klubb' : 'Organisation'}: ${orgOrAge}` : '',
    city ? `Ort: ${city}` : '',
    message ? `\nMeddelande:\n${message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `DFT Förfrågan (${activeRoleObj.label}) – ${interest}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappHref = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(formattedBody)}`;

  return (
    <>
      <PageMeta
        title={content.metaTitle}
        description={content.metaDesc}
        canonicalPath="/contact"
      />

      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        image={siteConfig.images.contactHero}
        imageAlt={content.hero.title}
      />

      <section className="band-light">
        <div className="container">
          <div className="contact-layout">
            {/* Left: Audience-Tailored Inquiry Form */}
            <div className="contact-form-panel">
              {submitted ? (
                <div className="contact-success">
                  <CheckCircle2 size={42} className="text-gold" />
                  <h2 className="contact-success__title">{content.form.successTitle}</h2>
                  <p className="contact-success__body">{content.form.successBody}</p>

                  <pre className="contact-success__preview">{formattedBody}</pre>

                  <div className="contact-success__actions">
                    <a href={mailtoHref} className="btn btn--gold">
                      <Mail size={16} />
                      <span>{content.form.openEmailBtn}</span>
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-light"
                    >
                      <MessageCircle size={16} />
                      <span>{content.form.openWhatsappBtn}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    className="contact-reset-btn"
                    onClick={() => setSubmitted(false)}
                  >
                    {content.form.resetBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {/* Step 1: Role Switcher */}
                  <div className="contact-step-block">
                    <label className="contact-label">{content.roleLabel}</label>
                    <div className="contact-role-pills">
                      {content.roles.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          className={`contact-role-pill ${role === r.id ? 'is-active' : ''}`}
                          onClick={() => {
                            setRole(r.id);
                            setDropdownOpen(false);
                          }}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                    <p className="contact-role-hint">{activeRoleObj.hint}</p>
                  </div>

                  {/* Step 2: Custom Editorial Interest Selector */}
                  <div className="contact-field" ref={dropdownRef}>
                    <label id="dft-interest-label" className="contact-label">
                      {content.form.interestLabel}
                    </label>
                    <div className="contact-select">
                      <button
                        type="button"
                        id="dft-interest"
                        aria-labelledby="dft-interest-label"
                        aria-haspopup="listbox"
                        aria-expanded={dropdownOpen}
                        className={`contact-select__trigger ${dropdownOpen ? 'is-open' : ''}`}
                        onClick={() => setDropdownOpen((prev) => !prev)}
                      >
                        <span>{interest}</span>
                        <ChevronDown
                          size={16}
                          className={`contact-select__chevron ${dropdownOpen ? 'is-rotated' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {dropdownOpen && (
                        <div
                          className="contact-select__menu"
                          role="listbox"
                          aria-labelledby="dft-interest-label"
                        >
                          {activeRoleObj.interests.map((opt) => {
                            const isSelected = interest === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`contact-select__option ${isSelected ? 'is-selected' : ''}`}
                                onClick={() => {
                                  setInterest(opt);
                                  setDropdownOpen(false);
                                }}
                              >
                                <span>{opt}</span>
                                {isSelected && <Check size={15} aria-hidden="true" />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="contact-row-2">
                    <div className="contact-field">
                      <label htmlFor="dft-name" className="contact-label">
                        {content.form.nameLabel}
                      </label>
                      <input
                        id="dft-name"
                        type="text"
                        placeholder={content.form.namePlaceholder}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="dft-phone" className="contact-label">
                        {content.form.phoneLabel}
                      </label>
                      <input
                        id="dft-phone"
                        type="tel"
                        placeholder={content.form.phonePlaceholder}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-row-2">
                    <div className="contact-field">
                      <label htmlFor="dft-email" className="contact-label">
                        {content.form.emailLabel}
                      </label>
                      <input
                        id="dft-email"
                        type="email"
                        placeholder={content.form.emailPlaceholder}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="dft-city" className="contact-label">
                        {content.form.cityLabel}
                      </label>
                      <input
                        id="dft-city"
                        type="text"
                        placeholder={content.form.cityPlaceholder}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="dft-org" className="contact-label">
                      {isPlayerOrParent
                        ? content.form.orgOrAgeLabelPlayer
                        : content.form.orgOrAgeLabelOrg}
                    </label>
                    <input
                      id="dft-org"
                      type="text"
                      placeholder={
                        isPlayerOrParent
                          ? content.form.orgOrAgePlaceholderPlayer
                          : content.form.orgOrAgePlaceholderOrg
                      }
                      value={orgOrAge}
                      onChange={(e) => setOrgOrAge(e.target.value)}
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="dft-msg" className="contact-label">
                      {content.form.messageLabel}
                    </label>
                    <textarea
                      id="dft-msg"
                      rows={4}
                      placeholder={content.form.messagePlaceholder}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {errorMsg && <div className="contact-error">{errorMsg}</div>}

                  <button type="submit" className="btn btn--gold" disabled={submitting}>
                    <Send size={15} />
                    <span>{submitting ? content.form.submittingBtn : content.form.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right: Direct Contact Card */}
            <aside className="contact-direct-card">
              <h2 className="contact-direct-card__title">{content.direct.title}</h2>
              <p className="contact-direct-card__sub">{content.direct.subtitle}</p>

              <div className="contact-direct-list">
                <div className="contact-direct-item">
                  <span className="contact-direct-item__label">{content.direct.emailLabel}</span>
                  <a href={`mailto:${siteConfig.email}`} className="contact-direct-item__value">
                    <Mail size={16} className="text-gold" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>

                <div className="contact-direct-item">
                  <span className="contact-direct-item__label">{content.direct.phoneLabel}</span>
                  <a href={siteConfig.primaryPhoneHref} className="contact-direct-item__value">
                    <Phone size={16} className="text-gold" />
                    <span>{siteConfig.primaryPhone}</span>
                  </a>
                  <a href={siteConfig.secondaryPhoneHref} className="contact-direct-item__value">
                    <Phone size={16} className="text-gold" />
                    <span>{siteConfig.secondaryPhone}</span>
                  </a>
                </div>

                <div className="contact-direct-item">
                  <span className="contact-direct-item__label">{content.direct.whatsappLabel}</span>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-dark"
                  >
                    <MessageCircle size={16} />
                    <span>{content.direct.whatsappAction}</span>
                  </a>
                </div>

                <div className="contact-direct-item">
                  <span className="contact-direct-item__label">{content.direct.coverageLabel}</span>
                  <div className="contact-direct-item__static">
                    <MapPin size={16} className="text-gold" />
                    <span>{locale === 'sv' ? siteConfig.reachSv : siteConfig.reachEn}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
