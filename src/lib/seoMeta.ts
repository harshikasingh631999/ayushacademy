import {
  BHMS_SUBJECTS,
  PROF_YEAR_LABELS,
  type AppView,
  type BhmsProfYear,
} from '../types/academy';
import {
  buildAppPath,
  YEAR_PAGE_TITLES,
  type CurriculumRouteState,
} from './curriculumRoutes';
import {
  HOMEPAGE_SEO_FAQS,
  OG_IMAGE_ALT,
  OG_IMAGE_URL,
  SITE_NAME,
  SITE_ORIGIN,
} from '../data/seoFaqData';

interface RouteSeoConfig {
  title: string;
  description: string;
  ogType?: 'website' | 'profile' | 'article';
  noindex?: boolean;
  breadcrumbLabel?: string;
  parentBreadcrumb?: { label: string; path: string };
  schemaType?: 'home' | 'founder' | 'course' | 'collection' | 'about' | 'contact' | 'none';
  educationalLevel?: string;
}

const INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, nofollow';

const VIEW_SEO_MAP: Record<AppView, RouteSeoConfig> = {
  home: {
    title: 'AYUSH Universe — BHMS PYQs, Notes & AIAPGET Prep',
    description:
      'Study NCH CBDC BHMS curriculum, digital notes, solved university PYQs with model answers, and NTA-style AIAPGET Homoeopathy CBT mock tests on AYUSH Universe.',
    ogType: 'website',
    schemaType: 'home',
  },
  'course-first-bhms': {
    title: 'First BHMS + AIAPGET Integrated Program | AYUSH Universe',
    description:
      'Integrated First Professional BHMS University syllabus, subject-wise concept learning, university PYQs, topic-wise AIAPGET MCQs, and competitive assessments.',
    ogType: 'website',
    breadcrumbLabel: 'First BHMS + AIAPGET Integrated Program',
    schemaType: 'course',
    educationalLevel: 'First Professional BHMS + AIAPGET',
  },
  'course-second-bhms': {
    title: 'Second BHMS + AIAPGET Integrated Program | AYUSH Universe',
    description:
      'Integrated Second Year BHMS University syllabus with subject-wise concept learning, university PYQs, AIAPGET MCQs & PYQs, and performance tracking.',
    ogType: 'website',
    breadcrumbLabel: 'Second BHMS + AIAPGET Integrated Program',
    schemaType: 'course',
    educationalLevel: 'Second Professional BHMS + AIAPGET',
  },
  'course-third-bhms': {
    title: 'Third BHMS + AIAPGET Integrated Program | AYUSH Universe',
    description:
      'Integrated Third Year BHMS syllabus uniting clinical subject mastery, university PYQs, topic-wise AIAPGET MCQs, and competitive-level practice tests.',
    ogType: 'website',
    breadcrumbLabel: 'Third BHMS + AIAPGET Integrated Program',
    schemaType: 'course',
    educationalLevel: 'Third Professional BHMS + AIAPGET',
  },
  'course-final-bhms': {
    title: 'Final BHMS + AIAPGET Integrated Program | AYUSH Universe',
    description:
      'Integrated Final Year BHMS university examination preparation combined with AIAPGET PYQs, topic-wise MCQs, and full-length performance-tracked tests.',
    ogType: 'website',
    breadcrumbLabel: 'Final BHMS + AIAPGET Integrated Program',
    schemaType: 'course',
    educationalLevel: 'Final Professional BHMS + AIAPGET',
  },
  'course-bhms-bridge': {
    title: 'BHMS Bridge Course + AIAPGET Booster | AYUSH Universe',
    description:
      'Cross-year BHMS conceptual bridge program and rapid AIAPGET MCQ & PYQ booster with regular assessments and performance tracking.',
    ogType: 'website',
    breadcrumbLabel: 'BHMS Bridge Course + AIAPGET Booster',
    schemaType: 'course',
    educationalLevel: 'BHMS Bridge & AIAPGET Booster',
  },
  'course-aiapget': {
    title: 'Complete AIAPGET Target Preparation Program | AYUSH Universe',
    description:
      'Complete AIAPGET Homoeopathy syllabus across all BHMS subjects with previous year questions, subject-wise & full-length CBT practice tests, and performance tracking.',
    ogType: 'website',
    breadcrumbLabel: 'Complete AIAPGET Target Preparation Program',
    schemaType: 'course',
    educationalLevel: 'Postgraduate Medical Entrance (AIAPGET Homoeopathy)',
  },
  cbdc: {
    title: 'BHMS NCH CBDC Curriculum Explorer (1st–Final Prof) | AYUSH Universe',
    description:
      'Explore the complete NCH CBDC Regulations 2022 BHMS syllabus across First, Second, Third, and Final Professional years with 24 subjects and competencies.',
    ogType: 'website',
    breadcrumbLabel: 'BHMS Curriculum',
    schemaType: 'course',
    educationalLevel: 'Undergraduate Medical (BHMS)',
  },
  programs: {
    title: 'BHMS NCH CBDC Curriculum Explorer (1st–Final Prof) | AYUSH Universe',
    description:
      'Explore the complete NCH CBDC Regulations 2022 BHMS syllabus across First, Second, Third, and Final Professional years with 24 subjects and competencies.',
    ogType: 'website',
    breadcrumbLabel: 'BHMS Curriculum',
    schemaType: 'course',
    educationalLevel: 'Undergraduate Medical (BHMS)',
  },
  notes: {
    title: 'BHMS Subject-Wise Digital Notes & Revision Sheets | AYUSH Universe',
    description:
      'Study concise, exam-oriented BHMS digital notes, flowcharts, comparison tables, and NCH CBDC monographs across Anatomy, Organon, Materia Medica, and clinical subjects.',
    ogType: 'website',
    breadcrumbLabel: 'Digital Notes',
    schemaType: 'collection',
    educationalLevel: 'BHMS Undergraduate',
  },
  mcq: {
    title: 'BHMS & AIAPGET Homoeopathy MCQ Practice Bank | AYUSH Universe',
    description:
      'Practice source-labeled Homoeopathy MCQs filtered by BHMS subject, competency, and difficulty with detailed textbook explanations for university and AIAPGET exams.',
    ogType: 'website',
    breadcrumbLabel: 'MCQ Practice',
    schemaType: 'collection',
    educationalLevel: 'BHMS & AIAPGET',
  },
  pyq: {
    title: 'BHMS University Previous Year Question Papers (PYQs) | AYUSH Universe',
    description:
      'Access year-wise and subject-wise BHMS university previous year question papers with structured, exam-oriented model answers from 1st to Final Professional.',
    ogType: 'website',
    breadcrumbLabel: 'University PYQs',
    schemaType: 'collection',
    educationalLevel: 'BHMS 1st to Final Professional',
  },
  'university-pyqs': {
    title: 'BHMS University Examination PYQs (1st–Final Prof) | AYUSH Universe',
    description:
      'Browse original BHMS 1st, 2nd, 3rd, and Final Professional university exam questions organized subject-wise and year-wise with detailed model answers.',
    ogType: 'website',
    breadcrumbLabel: 'University Examination PYQs',
    schemaType: 'collection',
    educationalLevel: 'BHMS 1st to Final Professional',
  },
  'third-bhms-surgery-pyqs': {
    title: '3rd BHMS Surgery PYQs & Model Answers (2014–2021) | AYUSH Universe',
    description:
      'Study 32 original 3rd Professional BHMS Surgery university previous year questions organized year-wise and topic-wise with textbook-accurate surgical model answers.',
    ogType: 'website',
    breadcrumbLabel: '3rd BHMS Surgery PYQs',
    parentBreadcrumb: { label: 'University Examination PYQs', path: '/university-examination-pyqs' },
    schemaType: 'collection',
    educationalLevel: 'Third Professional BHMS',
  },
  'third-bhms-organon-pyqs': {
    title: '3rd BHMS Organon of Medicine PYQs & Model Answers | AYUSH Universe',
    description:
      'Study 65 original 3rd Professional BHMS Organon & Homoeopathic Philosophy university questions (2010–2022) with aphorism-verified model answers.',
    ogType: 'website',
    breadcrumbLabel: '3rd BHMS Organon PYQs',
    parentBreadcrumb: { label: 'University Examination PYQs', path: '/university-examination-pyqs' },
    schemaType: 'collection',
    educationalLevel: 'Third Professional BHMS',
  },
  'final-bhms-pyqs': {
    title: 'Final BHMS – Previous Year Questions & Model Answers | AYUSH Universe',
    description:
      'Study 102 complete Final Professional BHMS university exam papers (2010–2019) and 513 numbered questions with structured model answers across Community Medicine, Materia Medica, Organon, Practice of Medicine, and Repertory.',
    ogType: 'website',
    breadcrumbLabel: 'Final BHMS PYQs',
    parentBreadcrumb: { label: 'University Examination PYQs', path: '/university-examination-pyqs' },
    schemaType: 'collection',
    educationalLevel: 'Final Professional BHMS',
  },
  'aiapget-pyq': {
    title: 'AIAPGET Homoeopathy Previous Year Papers & CBT Mode | AYUSH Universe',
    description:
      'Solve year-wise AIAPGET Homoeopathy previous year papers (2019–2025) in authentic NTA Computer-Based Test (CBT) mode with +4/-1 scoring and answer review.',
    ogType: 'website',
    breadcrumbLabel: 'AIAPGET PYQs',
    parentBreadcrumb: { label: 'AIAPGET Preparation', path: '/aiapget-prep' },
    schemaType: 'collection',
    educationalLevel: 'Postgraduate Entrance (AIAPGET Homoeopathy)',
  },
  aiapget: {
    title: 'AIAPGET Homoeopathy Preparation & 120-Q Blueprint | AYUSH Universe',
    description:
      'Prepare for AIAPGET Homoeopathy with the official 120-question NTA subject weightage blueprint, high-yield topics, previous papers, and CBT mock tests.',
    ogType: 'website',
    breadcrumbLabel: 'AIAPGET Preparation',
    schemaType: 'course',
    educationalLevel: 'Postgraduate Entrance (AIAPGET Homoeopathy)',
  },
  tests: {
    title: 'BHMS & AIAPGET CBT Mock Test Series | AYUSH Universe',
    description:
      'Take timed full-length and subject-wise Computer-Based Test (CBT) mock exams for BHMS and AIAPGET Homoeopathy with instant accuracy and score analytics.',
    ogType: 'website',
    breadcrumbLabel: 'CBT Mock Tests',
    schemaType: 'collection',
    educationalLevel: 'BHMS & AIAPGET',
  },
  ntet: {
    title: 'NTET Homoeopathy CBT Mock Tests & Previous Year Papers | AYUSH Universe',
    description:
      'Practice NTET Homoeopathy (National Teachers Eligibility Test) in authentic NTA-style CBT mode with live countdown timer, 5-state question palette, verified answer keys, and subject-wise performance analysis.',
    ogType: 'website',
    breadcrumbLabel: 'NTET Homoeopathy',
    schemaType: 'collection',
    educationalLevel: 'AYUSH Faculty & PG Aspirants',
  },
  'university-exam': {
    title: 'BHMS University Exam Writing Strategy & Prep | AYUSH Universe',
    description:
      'Master structured BHMS university theory paper writing for 20-mark long answers, 5-mark short notes, and high-yield clinical comparisons across all years.',
    ogType: 'website',
    breadcrumbLabel: 'University Exam Prep',
    schemaType: 'collection',
    educationalLevel: 'BHMS Undergraduate',
  },
  'practical-viva': {
    title: 'BHMS Practical, OSPE Spotters & Viva-Voce Guide | AYUSH Universe',
    description:
      'Prepare for BHMS practical exams with structured OSPE checklists, museum specimen spotters, surgical instruments, and examiner viva-voce model answers.',
    ogType: 'website',
    breadcrumbLabel: 'Practical & Viva',
    schemaType: 'collection',
    educationalLevel: 'BHMS Undergraduate',
  },
  'clinical-cases': {
    title: 'BHMS Clinical Cases, Repertory & Bedside Learning | AYUSH Universe',
    description:
      'Study bedside clinical cases with history taking, differential diagnosis, laboratory workup, miasmatic analysis, and homoeopathic case-taking synthesis.',
    ogType: 'website',
    breadcrumbLabel: 'Clinical Cases',
    schemaType: 'collection',
    educationalLevel: 'BHMS Clinical & Internship',
  },
  founder: {
    title: 'Dr. Harshika Singh — Founder & Creator | AYUSH Universe',
    description:
      'Meet Dr. Harshika Singh | BHMS | MD (Hom.), Founder and Creator of AYUSH Universe, dedicated to structured, accessible BHMS and AIAPGET education.',
    ogType: 'profile',
    breadcrumbLabel: 'Founder — Dr. Harshika Singh',
    schemaType: 'founder',
  },
  about: {
    title: 'About AYUSH Universe — Academic Vision & NCH Alignment',
    description:
      'Learn about AYUSH Universe’s mission, NCH CBDC 2022 academic standards, verified PYQ editorial workflow, and commitment to Homoeopathy students across India.',
    ogType: 'website',
    breadcrumbLabel: 'About Us',
    schemaType: 'about',
  },
  'faculty-directory': {
    title: 'Faculty Editorial Panels & Subject Reviewers | AYUSH Universe',
    description:
      'Explore the academic review scope and homoeopathic subject editorial panels guiding BHMS curriculum notes, PYQ model answers, and AIAPGET preparation.',
    ogType: 'website',
    breadcrumbLabel: 'Faculty Directory',
    parentBreadcrumb: { label: 'About Us', path: '/about' },
    schemaType: 'about',
  },
  contact: {
    title: 'Contact AYUSH Universe — Academic Inquiries & Support',
    description:
      'Reach AYUSH Universe for BHMS study resource queries, syllabus feedback, university PYQ submissions, or institutional academic collaborations.',
    ogType: 'website',
    breadcrumbLabel: 'Contact Us',
    schemaType: 'contact',
  },
  legal: {
    title: 'Privacy Policy, Academic Disclaimer & Terms | AYUSH Universe',
    description:
      'Review AYUSH Universe’s privacy policy, terms of use, and educational disclaimer for BHMS and AIAPGET study resources.',
    ogType: 'website',
    breadcrumbLabel: 'Policies & Terms',
    schemaType: 'none',
  },
  // Private / User-Specific / Admin Workspaces (strictly noindex)
  dashboard: {
    title: 'Student Dashboard | AYUSH Universe',
    description: 'Personalized BHMS study progress, recent CBT test attempts, and saved bookmarks.',
    noindex: true,
    schemaType: 'none',
  },
  profile: {
    title: 'Student Profile & Preferences | AYUSH Universe',
    description: 'Manage your BHMS professional year, college details, and AIAPGET study goals.',
    noindex: true,
    schemaType: 'none',
  },
  revision: {
    title: 'Personal Revision Centre | AYUSH Universe',
    description: 'Review your bookmarked BHMS questions, flashcards, and weak-area revision deck.',
    noindex: true,
    schemaType: 'none',
  },
  planner: {
    title: 'Academic Study Planner | AYUSH Universe',
    description: 'Track daily, weekly, and exam-season BHMS and AIAPGET study schedules.',
    noindex: true,
    schemaType: 'none',
  },
  doubts: {
    title: 'Academic Doubt Support Desk | AYUSH Universe',
    description: 'Submit subject-specific BHMS doubts and view faculty academic clarifications.',
    noindex: true,
    schemaType: 'none',
  },
  'ai-assistant': {
    title: 'AI Study Assistant | AYUSH Universe',
    description: 'Grounded academic study support for BHMS and AIAPGET revision.',
    noindex: true,
    schemaType: 'none',
  },
  'faculty-studio': {
    title: 'Faculty Content Studio | AYUSH Universe',
    description: 'Editorial workflow for authoring and reviewing BHMS academic resources.',
    noindex: true,
    schemaType: 'none',
  },
  admin: {
    title: 'Admin Console | AYUSH Universe',
    description: 'Platform administration and content moderation dashboard.',
    noindex: true,
    schemaType: 'none',
  },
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

function formatChapterSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function resolveCurriculumSeo(route: CurriculumRouteState): {
  config: RouteSeoConfig;
  breadcrumbs: Array<{ name: string; url: string }>;
  courseMeta?: { name: string; description: string; code?: string };
} {
  const baseBreadcrumbs = [
    { name: 'Home', url: `${SITE_ORIGIN}/` },
    { name: 'BHMS Curriculum', url: `${SITE_ORIGIN}/bhms-curriculum` },
  ];

  if (route.level === 'select') {
    return {
      config: VIEW_SEO_MAP.cbdc,
      breadcrumbs: baseBreadcrumbs,
      courseMeta: {
        name: 'BHMS NCH CBDC Curriculum (1st to Final Professional)',
        description: VIEW_SEO_MAP.cbdc.description,
        code: 'NCH-CBDC-BHMS-2022',
      },
    };
  }

  const yearInfo = PROF_YEAR_LABELS[route.year as BhmsProfYear];
  const yearTitleInfo = YEAR_PAGE_TITLES[route.year as BhmsProfYear];
  const yearPath = buildAppPath('cbdc', { level: 'year', year: route.year });
  const yearUrl = `${SITE_ORIGIN}${yearPath}`;

  if (route.level === 'year') {
    const title = `${yearTitleInfo.pageTitle} Syllabus & Subjects (NCH CBDC) | ${SITE_NAME}`;
    const description = `${yearInfo.title} (${yearInfo.duration}) NCH CBDC syllabus: ${yearInfo.summary}`;
    return {
      config: {
        title,
        description: description.slice(0, 160),
        ogType: 'website',
        schemaType: 'course',
        educationalLevel: yearInfo.title,
      },
      breadcrumbs: [...baseBreadcrumbs, { name: yearTitleInfo.breadcrumb, url: yearUrl }],
      courseMeta: {
        name: `${yearInfo.title} — NCH CBDC Syllabus`,
        description,
      },
    };
  }

  const subject = BHMS_SUBJECTS.find(
    (s) =>
      s.profYear === route.year &&
      s.code.toLowerCase() === route.subjectCode.toLowerCase()
  );
  const subjectName = subject?.name || route.subjectCode;
  const subjectCode = subject?.officialCode || subject?.code || route.subjectCode;
  const subjectPath = buildAppPath('cbdc', {
    level: 'subject',
    year: route.year,
    subjectCode: route.subjectCode,
  });
  const subjectUrl = `${SITE_ORIGIN}${subjectPath}`;

  if (route.level === 'subject') {
    const title = `${subject?.shortName || subjectName} (${yearInfo.short}) Syllabus & Notes | ${SITE_NAME}`;
    const description = `Official NCH CBDC syllabus for ${subjectName} (${subjectCode}) in ${yearInfo.title}. ${subject?.nchPaperStructure || 'Competencies, notes, and exam guidance.'}`;
    return {
      config: {
        title,
        description: description.slice(0, 160),
        ogType: 'website',
        schemaType: 'course',
        educationalLevel: yearInfo.title,
      },
      breadcrumbs: [
        ...baseBreadcrumbs,
        { name: yearTitleInfo.breadcrumb, url: yearUrl },
        { name: subject?.shortName || subjectName, url: subjectUrl },
      ],
      courseMeta: {
        name: `${subjectName} (${yearInfo.short})`,
        description,
        code: subjectCode,
      },
    };
  }

  const chapterLabel = formatChapterSlug(route.chapterSlug);
  const chapterPath = buildAppPath('cbdc', route);
  const chapterUrl = `${SITE_ORIGIN}${chapterPath}`;
  const title = `${chapterLabel} — ${subject?.shortName || subjectName} (${yearInfo.short}) | ${SITE_NAME}`;
  const description = `Study ${chapterLabel} under ${subjectName} (${subjectCode}) for ${yearInfo.title} on AYUSH Universe with NCH CBDC competencies and exam notes.`;

  return {
    config: {
      title,
      description: description.slice(0, 160),
      ogType: 'article',
      schemaType: 'course',
      educationalLevel: yearInfo.title,
    },
    breadcrumbs: [
      ...baseBreadcrumbs,
      { name: yearTitleInfo.breadcrumb, url: yearUrl },
      { name: subject?.shortName || subjectName, url: subjectUrl },
      { name: chapterLabel, url: chapterUrl },
    ],
    courseMeta: {
      name: `${chapterLabel} — ${subjectName}`,
      description,
      code: subjectCode,
    },
  };
}

function buildBreadcrumbListNode(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function syncRouteJsonLd(
  activeView: AppView,
  canonicalUrl: string,
  config: RouteSeoConfig,
  breadcrumbs: Array<{ name: string; url: string }>,
  courseMeta?: { name: string; description: string; code?: string }
) {
  // Remove legacy founder-only script if present
  document.getElementById('ayush-founder-jsonld')?.remove();

  const scriptId = 'ayush-route-jsonld';
  const existing = document.getElementById(scriptId);

  if (config.noindex) {
    existing?.remove();
    return;
  }

  const graphNodes: Record<string, unknown>[] = [];

  if (breadcrumbs.length > 1) {
    graphNodes.push(buildBreadcrumbListNode(breadcrumbs));
  }

  if (config.schemaType === 'home') {
    graphNodes.push({
      '@type': 'FAQPage',
      '@id': `${SITE_ORIGIN}/#faq`,
      url: `${SITE_ORIGIN}/`,
      mainEntity: HOMEPAGE_SEO_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  } else if (config.schemaType === 'founder') {
    graphNodes.push({
      '@type': 'ProfilePage',
      '@id': `${SITE_ORIGIN}/founder#profilepage`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      mainEntity: {
        '@type': 'Person',
        '@id': `${SITE_ORIGIN}/founder#person`,
        name: 'Dr. Harshika Singh',
        honorificPrefix: 'Dr.',
        jobTitle: 'Founder & Creator, AYUSH Universe',
        description:
          'Dr. Harshika Singh | BHMS | MD (Hom.) — Founder & Creator of AYUSH Universe, an educational initiative dedicated to making BHMS and AIAPGET Homoeopathy resources accessible.',
        url: `${SITE_ORIGIN}/founder`,
        sameAs: [
          'https://www.instagram.com/drharshikawellness/',
          'https://www.facebook.com/drharshikawellness/',
          'https://www.drharshika.in',
        ],
        worksFor: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
      },
    });
  } else if (config.schemaType === 'course') {
    graphNodes.push({
      '@type': 'Course',
      '@id': `${canonicalUrl}#course`,
      url: canonicalUrl,
      name: courseMeta?.name || config.title,
      description: courseMeta?.description || config.description,
      ...(courseMeta?.code ? { courseCode: courseMeta.code } : {}),
      educationalLevel: config.educationalLevel || 'Undergraduate Medical (BHMS)',
      inLanguage: 'en-IN',
      provider: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      isAccessibleForFree: true,
    });
  } else if (config.schemaType === 'collection') {
    graphNodes.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${SITE_ORIGIN}/#website`,
      },
      mainEntity: {
        '@type': 'LearningResource',
        name: config.breadcrumbLabel || config.title,
        description: config.description,
        educationalLevel: config.educationalLevel || 'BHMS & AIAPGET',
        learningResourceType: activeView.includes('pyq')
          ? 'Previous Year Examination Questions & Model Answers'
          : activeView === 'notes'
            ? 'Study Notes & Monographs'
            : 'Interactive Practice & Assessment',
        isAccessibleForFree: true,
        provider: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
      },
    });
  } else if (config.schemaType === 'about') {
    graphNodes.push({
      '@type': 'AboutPage',
      '@id': `${canonicalUrl}#about`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#organization` },
    });
  } else if (config.schemaType === 'contact') {
    graphNodes.push({
      '@type': 'ContactPage',
      '@id': `${canonicalUrl}#contact`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#organization` },
    });
  }

  if (graphNodes.length === 0) {
    existing?.remove();
    return;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': graphNodes,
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

export function applyRouteSeoMetadata(
  activeView: AppView,
  curriculumRoute?: CurriculumRouteState
) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const isCurriculumView = activeView === 'cbdc' || activeView === 'programs';
  const resolvedPath = buildAppPath(activeView, curriculumRoute);
  const canonicalUrl = `${SITE_ORIGIN}${resolvedPath === '/' ? '/' : resolvedPath}`;

  let config: RouteSeoConfig;
  let breadcrumbs: Array<{ name: string; url: string }> = [{ name: 'Home', url: `${SITE_ORIGIN}/` }];
  let courseMeta: { name: string; description: string; code?: string } | undefined;

  if (isCurriculumView && curriculumRoute) {
    const curriculumSeo = resolveCurriculumSeo(curriculumRoute);
    config = curriculumSeo.config;
    breadcrumbs = curriculumSeo.breadcrumbs;
    courseMeta = curriculumSeo.courseMeta;
  } else {
    config = VIEW_SEO_MAP[activeView] || VIEW_SEO_MAP.home;
    if (config.parentBreadcrumb) {
      breadcrumbs.push({
        name: config.parentBreadcrumb.label,
        url: `${SITE_ORIGIN}${config.parentBreadcrumb.path}`,
      });
    }
    if (config.breadcrumbLabel && activeView !== 'home') {
      breadcrumbs.push({
        name: config.breadcrumbLabel,
        url: canonicalUrl,
      });
    }
  }

  const ogType = config.ogType || 'website';

  document.title = config.title;
  upsertMetaTag('name', 'description', config.description);
  upsertMetaTag('name', 'robots', config.noindex ? NOINDEX_ROBOTS : INDEX_ROBOTS);
  upsertMetaTag('property', 'og:title', config.title);
  upsertMetaTag('property', 'og:description', config.description);
  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:site_name', SITE_NAME);
  upsertMetaTag('property', 'og:image', OG_IMAGE_URL);
  upsertMetaTag('property', 'og:image:alt', OG_IMAGE_ALT);
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:url', canonicalUrl);
  upsertMetaTag('name', 'twitter:title', config.title);
  upsertMetaTag('name', 'twitter:description', config.description);
  upsertMetaTag('name', 'twitter:image', OG_IMAGE_URL);
  upsertMetaTag('name', 'twitter:image:alt', OG_IMAGE_ALT);
  upsertCanonical(canonicalUrl);

  syncRouteJsonLd(activeView, canonicalUrl, config, breadcrumbs, courseMeta);
}
