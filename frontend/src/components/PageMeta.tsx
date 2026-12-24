import React, { useEffect } from 'react';
import { siteConfig } from '../content/siteContent';

interface PageMetaProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  noindex?: boolean;
}

export const PageMeta: React.FC<PageMetaProps> = ({
  title,
  description,
  canonicalPath = '',
  noindex = false,
}) => {
  const fullTitle = title
    ? `${title}`
    : `${siteConfig.brandShort} – ${siteConfig.brandName} | ${siteConfig.tagline}`;

  const metaDesc =
    description ||
    'Din Fotbollstränare (DFT) – Modern plattform för spelarutveckling, scouting, utbildning och karriärutveckling.';
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://dinfotbollstranare.se';
  const canonicalUrl = `${origin}${canonicalPath}`;

  useEffect(() => {
    document.title = fullTitle;

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', metaDesc);

    let robotsTag = document.querySelector('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.setAttribute('name', 'robots');
      document.head.appendChild(robotsTag);
    }
    robotsTag.setAttribute('content', noindex ? 'noindex, nofollow' : 'index, follow');

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [fullTitle, metaDesc, canonicalUrl, noindex]);

  return null;
};
