import { BHMS_SUBJECTS, type AppView, type BhmsProfYear } from '../types/academy';

export type CurriculumRouteState =
  | { level: 'select' }
  | { level: 'year'; year: BhmsProfYear }
  | { level: 'subject'; year: BhmsProfYear; subjectCode: string }
  | { level: 'chapter'; year: BhmsProfYear; subjectCode: string; chapterSlug: string };

export const YEAR_TO_SLUG: Record<BhmsProfYear, string> = {
  first_prof: '1st-professional',
  second_prof: '2nd-professional',
  third_prof: '3rd-professional',
  final_prof: 'final-professional',
};

export const SLUG_TO_YEAR: Record<string, BhmsProfYear> = {
  '1st-professional': 'first_prof',
  '2nd-professional': 'second_prof',
  '3rd-professional': 'third_prof',
  'final-professional': 'final_prof',
};

export const YEAR_PAGE_TITLES: Record<BhmsProfYear, { pageTitle: string; breadcrumb: string }> = {
  first_prof: { pageTitle: 'BHMS – 1st Professional', breadcrumb: '1st Professional' },
  second_prof: { pageTitle: 'BHMS – 2nd Professional', breadcrumb: '2nd Professional' },
  third_prof: { pageTitle: 'BHMS – 3rd Professional', breadcrumb: '3rd Professional' },
  final_prof: { pageTitle: 'BHMS – Final Professional', breadcrumb: 'Final Professional' },
};

export function slugifySegment(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const VIEW_TO_PATH: Record<AppView, string> = {
  home: '/',
  'course-first-bhms': '/courses/first-bhms',
  'course-second-bhms': '/courses/second-bhms',
  'course-third-bhms': '/courses/third-bhms',
  'course-final-bhms': '/courses/final-bhms',
  'course-bhms-bridge': '/courses/bhms-bridge-booster',
  'course-aiapget': '/courses/aiapget',
  dashboard: '/dashboard',
  profile: '/my-profile',
  programs: '/bhms-curriculum',
  cbdc: '/bhms-curriculum',
  notes: '/notes',
  mcq: '/mcq-practice',
  pyq: '/university-pyqs',
  'university-pyqs': '/university-examination-pyqs',
  'third-bhms-surgery-pyqs': '/3rd-bhms-surgery-pyqs',
  'third-bhms-organon-pyqs': '/3rd-bhms-organon-pyqs',
  'final-bhms-pyqs': '/final-bhms-pyqs',
  'aiapget-pyq': '/aiapget-pyqs',
  ntet: '/ntet',
  tests: '/mock-tests',
  'university-exam': '/university-exam-prep',
  'practical-viva': '/practical-viva',
  'clinical-cases': '/clinical-cases',
  aiapget: '/aiapget-prep',
  revision: '/revision-centre',
  planner: '/academic-planner',
  doubts: '/doubt-support',
  'ai-assistant': '/ai-study-assistant',
  'faculty-directory': '/faculty',
  'faculty-studio': '/faculty-studio',
  admin: '/admin',
  founder: '/founder',
  about: '/about',
  contact: '/contact',
  legal: '/policies',
};

const PATH_TO_VIEW: Record<string, AppView> = Object.entries(VIEW_TO_PATH).reduce(
  (acc, [view, path]) => {
    if (view !== 'programs') {
      acc[path] = view as AppView;
    }
    return acc;
  },
  {} as Record<string, AppView>
);

export function getSubjectUrlSegment(year: BhmsProfYear, subjectCode: string): string {
  const matched = BHMS_SUBJECTS.find(
    (s) => s.profYear === year && s.code.toLowerCase() === subjectCode.toLowerCase()
  );
  return encodeURIComponent(matched?.urlSlug || subjectCode);
}

export function buildCurriculumPath(route: CurriculumRouteState): string {
  if (route.level === 'select') return '/bhms-curriculum';
  const yearSlug = YEAR_TO_SLUG[route.year];
  if (route.level === 'year') {
    return `/bhms-curriculum/${yearSlug}`;
  }
  const safeSubject = getSubjectUrlSegment(route.year, route.subjectCode);
  if (route.level === 'subject') {
    return `/bhms-curriculum/${yearSlug}/${safeSubject}`;
  }
  const safeChapter = encodeURIComponent(route.chapterSlug);
  return `/bhms-curriculum/${yearSlug}/${safeSubject}/${safeChapter}`;
}

export function buildAppPath(view: AppView, curriculumRoute?: CurriculumRouteState): string {
  if (view === 'cbdc' || view === 'programs') {
    return buildCurriculumPath(curriculumRoute || { level: 'select' });
  }
  return VIEW_TO_PATH[view] || '/';
}

export function parsePathname(pathname: string): {
  view: AppView;
  curriculumRoute: CurriculumRouteState;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/bhms-curriculum' || clean.startsWith('/bhms-curriculum/')) {
    const parts = clean
      .split('/')
      .filter(Boolean)
      .slice(1)
      .map((seg) => {
        try {
          return decodeURIComponent(seg);
        } catch {
          return seg;
        }
      });

    if (parts.length === 0) {
      return { view: 'cbdc', curriculumRoute: { level: 'select' } };
    }

    const year = SLUG_TO_YEAR[parts[0]];
    if (!year) {
      return { view: 'cbdc', curriculumRoute: { level: 'select' } };
    }

    if (parts.length === 1) {
      return { view: 'cbdc', curriculumRoute: { level: 'year', year } };
    }

    const rawSeg = parts[1].toLowerCase();
    const subjectMeta = BHMS_SUBJECTS.find(
      (s) =>
        s.profYear === year &&
        (s.code.toLowerCase() === rawSeg ||
          (s.urlSlug && s.urlSlug.toLowerCase() === rawSeg) ||
          (s.officialCode && s.officialCode.toLowerCase() === rawSeg) ||
          slugifySegment(s.code) === rawSeg ||
          slugifySegment(s.name) === rawSeg)
    );
    if (!subjectMeta) {
      return { view: 'cbdc', curriculumRoute: { level: 'year', year } };
    }

    if (parts.length === 2) {
      return {
        view: 'cbdc',
        curriculumRoute: { level: 'subject', year, subjectCode: subjectMeta.code },
      };
    }

    return {
      view: 'cbdc',
      curriculumRoute: {
        level: 'chapter',
        year,
        subjectCode: subjectMeta.code,
        chapterSlug: parts[2],
      },
    };
  }

  const matchedView = PATH_TO_VIEW[clean] || 'home';
  return {
    view: matchedView,
    curriculumRoute: { level: 'select' },
  };
}
