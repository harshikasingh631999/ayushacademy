import type { AppView } from '../types/academy';

const DEFAULT_SEO = {
  title: 'AYUSH Universe — BHMS & AIAPGET Digital Learning Platform',
  description:
    'Digital academic learning and test preparation platform for BHMS students and AIAPGET Homoeopathy aspirants built on the NCH Competency-Based Dynamic Curriculum (CBDC).',
  ogType: 'website',
};

const FOUNDER_SEO = {
  title: 'Dr. Harshika Singh | Founder & Creator – AYUSH UNIVERSE',
  description:
    'Meet Dr. Harshika Singh, Founder and Creator of AYUSH UNIVERSE, an educational initiative dedicated to making AYUSH learning resources more accessible.',
  ogType: 'profile',
};

function upsertMetaTag(
  selectorAttr: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${selectorAttr}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(selectorAttr, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function syncFounderJsonLd(isFounderPage: boolean, pageUrl: string) {
  const scriptId = 'ayush-founder-jsonld';
  const existing = document.getElementById(scriptId);

  if (!isFounderPage) {
    existing?.remove();
    return;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl,
    name: FOUNDER_SEO.title,
    description: FOUNDER_SEO.description,
    mainEntity: {
      '@type': 'Person',
      name: 'Dr. Harshika Singh',
      honorificPrefix: 'Dr.',
      jobTitle: 'Founder & Creator, AYUSH UNIVERSE',
      description:
        'BHMS, MD (Hom.) Scholar and Founder & Creator of AYUSH UNIVERSE, an educational initiative dedicated to making AYUSH learning resources more accessible.',
      url: 'https://ayushuniverse.vercel.app/founder',
      worksFor: {
        '@type': 'EducationalOrganization',
        name: 'AYUSH UNIVERSE',
        url: 'https://ayushuniverse.vercel.app/',
      },
    },
  };

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

const THIRD_BHMS_SURGERY_PYQ_SEO = {
  title: '3rd BHMS – Surgery Previous Year Questions (PYQ) & Model Answers | AYUSH UNIVERSE',
  description:
    'Study original 3rd Professional BHMS Surgery university previous year questions (2014–2021) organised year-wise and topic-wise with textbook-accurate model answers.',
  ogType: 'website',
};

const THIRD_BHMS_ORGANON_PYQ_SEO = {
  title: '3rd BHMS – Organon of Medicine & Philosophy PYQs & Model Answers | AYUSH UNIVERSE',
  description:
    'Study original 3rd Professional BHMS Organon of Medicine & Homoeopathic Philosophy university previous year questions (2010–2022) organised year-wise and topic-wise with aphorism-verified model answers.',
  ogType: 'website',
};

const FINAL_BHMS_PYQ_SEO = {
  title: 'Final BHMS Previous Year Question Papers (PYQ) & Model Answers | AYUSH UNIVERSE',
  description:
    'Study Final Professional BHMS previous year university questions organized subject-wise and year-wise with structured, exam-oriented model answers across all 5 subjects.',
  ogType: 'website',
};

export function applyRouteSeoMetadata(activeView: AppView) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const isFounder = activeView === 'founder';
  const meta = isFounder
    ? FOUNDER_SEO
    : activeView === 'third-bhms-surgery-pyqs'
      ? THIRD_BHMS_SURGERY_PYQ_SEO
      : activeView === 'third-bhms-organon-pyqs'
        ? THIRD_BHMS_ORGANON_PYQ_SEO
        : activeView === 'final-bhms-pyqs'
          ? FINAL_BHMS_PYQ_SEO
          : DEFAULT_SEO;
  const currentUrl = window.location.origin + window.location.pathname;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:url', currentUrl);
  upsertMetaTag('property', 'og:site_name', 'AYUSH UNIVERSE');
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertCanonical(currentUrl);
  syncFounderJsonLd(isFounder, currentUrl);
}
