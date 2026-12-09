import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { AppView } from '../types/academy';
import { BrandMark, ThemeToggleButton } from './ThemeControls';

/**
 * Clean, unbranded original studio portrait of Dr. Harshika Singh (740 x 692).
 * Extracted directly from her original photograph with all promotional poster
 * text and clinic branding removed while preserving every pixel of her likeness.
 */
export const FOUNDER_PORTRAIT_URL = '/assets/founder-portrait-clean.jpg';

export const FOUNDER_SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    actionLabel: 'Direct Message',
    subtitle: 'WhatsApp',
    href: 'https://wa.me/919258715490',
    ariaLabel: 'Connect with Dr. Harshika Singh on WhatsApp',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    actionLabel: '@drharshikawellness',
    subtitle: 'Instagram',
    href: 'https://www.instagram.com/drharshikawellness/',
    ariaLabel: 'Visit Dr. Harshika Singh on Instagram',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    actionLabel: 'drharshikawellness',
    subtitle: 'Facebook',
    href: 'https://www.facebook.com/drharshikawellness/',
    ariaLabel: 'Visit Dr. Harshika Singh on Facebook',
  },
  {
    id: 'website',
    name: 'drharshika.in',
    actionLabel: 'Personal Website',
    subtitle: 'drharshika.in',
    href: 'https://www.drharshika.in',
    ariaLabel: 'Visit Dr. Harshika Singh website at drharshika.in',
  },
] as const;

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm0 18.18c-1.56 0-3.09-.42-4.43-1.22l-.32-.19-3.04.8.81-2.96-.21-.33A8.16 8.16 0 0 1 3.85 12c0-4.51 3.67-8.18 8.18-8.18 4.51 0 8.18 3.67 8.18 8.18s-3.67 8.18-8.18 8.18Zm4.49-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.57.21-1.07.14-1.17-.06-.1-.23-.16-.47-.29Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21.5v-8.2h2.76l.41-3.2H13.5V8.05c0-.93.26-1.56 1.59-1.56h1.7V3.63c-.29-.04-1.3-.13-2.47-.13-2.45 0-4.12 1.49-4.12 4.24v2.36H7.43v3.2h2.77v8.2h3.3Z" />
    </svg>
  );
}

function EditorialSocialIcon({
  id,
  className = 'w-[18px] h-[18px]',
}: {
  id: (typeof FOUNDER_SOCIAL_LINKS)[number]['id'];
  className?: string;
}) {
  switch (id) {
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'website':
      return <Globe className={className} />;
  }
}

/**
 * Editorial rectangular frame for Dr. Harshika Singh's clean original photograph.
 * Preserves full 740x692 natural proportions with object-contain on a clean
 * warm ivory backdrop — zero cropping, zero distortion, zero promotional text.
 */
export function FounderPortraitFrame({
  priority = false,
  className = '',
}: {
  priority?: boolean;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className={`relative w-full ${className}`}>
      <div className="relative bg-white dark:bg-[#11211C] p-2.5 sm:p-3 border border-[#C5A45D]/45 dark:border-[#C5A45D]/30 shadow-[0_20px_48px_-34px_rgba(16,61,48,0.3)]">
        <div className="relative w-full aspect-[740/692] bg-[#FAF4E8] dark:bg-[#14251F] border border-[#103D30]/10 dark:border-white/10 overflow-hidden flex items-center justify-center">
          {!imgFailed ? (
            <img
              src={FOUNDER_PORTRAIT_URL}
              alt="Dr. Harshika Singh, BHMS, MD (Hom.) Scholar — Founder and Creator of AYUSH UNIVERSE"
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#103D30] text-white">
              <p className="font-serif text-2xl font-semibold text-white">Dr. Harshika Singh</p>
              <p className="text-xs tracking-[0.16em] uppercase text-[#C5A45D] mt-2">
                BHMS | MD (Hom.) Scholar
              </p>
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}

/**
 * Restrained social links strip used on About / Contact views.
 */
export function ConnectWithFounderSection({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B69A62]">
            Official Channels
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#123C32] dark:text-[#F4F2EC] mt-1">
            Connect With Dr. Harshika Singh
          </h3>
        </div>
        <p className="text-xs text-[#252A27]/70 dark:text-[#B5C6BE]">
          Official social channels and personal website.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {FOUNDER_SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="group flex items-center justify-between gap-3 bg-white dark:bg-[#11211C] border border-[#123C32]/15 dark:border-[#233E36] hover:border-[#B69A62] px-4 py-3.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 border border-[#123C32]/15 dark:border-[#2B4B41] text-[#123C32] dark:text-[#D9C495] group-hover:bg-[#123C32] group-hover:text-white group-hover:border-[#123C32] flex items-center justify-center shrink-0 transition-colors">
                <EditorialSocialIcon id={item.id} className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold text-[#123C32] dark:text-[#F4F2EC] truncate">
                  {item.name}
                </p>
                <p className="text-[11.5px] text-[#252A27]/65 dark:text-[#9DB2A8] truncate">
                  {item.actionLabel}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#B69A62] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>
    </div>
  );
}

/**
 * HOMEPAGE – FOUNDER INTRODUCTION STRIP (NO PHOTO)
 * Minimal, prestigious split deep-forest-green and warm-ivory editorial strip.
 * Displays Dr. Harshika Singh's identity, vision line, and a direct CTA to /founder.
 */
export function HomepageFounderSection({
  onReadFullStory,
}: {
  onReadFullStory: () => void;
}) {
  return (
    <section
      aria-labelledby="homepage-founder-heading"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="relative rounded-[18px] overflow-hidden border border-[#C5A45D]/75 dark:border-[#C5A45D]/45 bg-[#F7F4EA] dark:bg-[#11211B] shadow-[0_16px_36px_-26px_rgba(16,61,48,0.32)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Deep Forest-Green Identity Block */}
          <div className="lg:col-span-5 relative bg-[#103D30] dark:bg-[#0B2B22] text-white px-6 py-6 sm:px-9 sm:py-7 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 mb-1.5">
              <span aria-hidden="true" className="w-4 h-px bg-[#C5A45D]" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#DFC487]">
                FOUNDER &amp; CREATOR
              </p>
            </div>

            <h2
              id="homepage-founder-heading"
              className="font-serif text-[27px] sm:text-[32px] font-semibold tracking-[-0.01em] leading-[1.12] text-white"
            >
              Dr. Harshika Singh
            </h2>

            <p className="text-[13.5px] font-medium tracking-[0.04em] text-[#DFC487] mt-1">
              BHMS{' '}
              <span className="text-[#C5A45D]/70 mx-1" aria-hidden="true">
                |
              </span>{' '}
              MD (Hom.) Scholar
            </p>

            {/* Subtle champagne-gold angled divider transitioning into ivory on desktop */}
            <svg
              viewBox="0 0 48 140"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block absolute top-0 -right-[1px] h-full w-10 pointer-events-none"
            >
              <polygon
                points="48,0 48,140 0,140 34,0"
                className="fill-[#F7F4EA] dark:fill-[#11211B]"
              />
              <line
                x1="34"
                y1="0"
                x2="0"
                y2="140"
                stroke="#C5A45D"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          {/* Right Warm-Ivory Statement & CTA Block */}
          <div className="lg:col-span-7 relative px-6 py-6 sm:px-9 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-[#F7F4EA] dark:bg-[#11211B]">
            <blockquote className="font-serif italic text-[17.5px] sm:text-[19.5px] leading-[1.45] text-[#103D30] dark:text-[#EFE8D6] max-w-[34ch] relative z-10">
              &ldquo;Building a more accessible and connected future for AYUSH education.&rdquo;
            </blockquote>

            <div className="shrink-0 relative z-10">
              <button
                type="button"
                onClick={onReadFullStory}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#D8B970] hover:bg-[#C5A45D] text-[#103D30] text-[13.5px] font-semibold tracking-[0.02em] border border-[#B89448]/70 shadow-xs transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#103D30]"
              >
                <span>Know More About Me</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Subtle minimal botanical leaf motif on far right */}
            <svg
              viewBox="0 0 110 110"
              fill="none"
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute right-2 bottom-0 w-24 h-24 text-[#103D30]/[0.08] dark:text-[#C5A45D]/[0.12]"
            >
              <path
                d="M96 98C74 74 52 54 18 38M96 98C88 64 76 38 56 14M96 98C62 94 34 86 10 72"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M56 14C66 28 70 46 66 64C48 54 44 34 56 14Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M18 38C36 36 52 44 62 60C44 62 28 54 18 38Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PlatformPillarItem {
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  view: AppView;
}

const PLATFORM_PILLARS: PlatformPillarItem[] = [
  {
    number: '01',
    title: 'AYUSH Curriculum Resources',
    description:
      'Year-wise academic structures aligned with the National Commission for Homoeopathy (NCH) Competency-Based Dynamic Curriculum, built to help students study with clarity from day one.',
    actionLabel: 'Explore Curriculum',
    view: 'cbdc',
  },
  {
    number: '02',
    title: 'Previous Year Questions',
    description:
      'Dedicated, separate archives for BHMS University Examination PYQs and AIAPGET entrance papers so students can understand authentic exam patterns without confusion.',
    actionLabel: 'Browse PYQ Archives',
    view: 'university-pyqs',
  },
  {
    number: '03',
    title: 'Subject-wise Notes & Study Materials',
    description:
      'Concise, structured, and exam-oriented digital monographs designed for thorough conceptual revision across Homoeopathic and allied medical subjects.',
    actionLabel: 'Read Digital Notes',
    view: 'notes',
  },
  {
    number: '04',
    title: 'CBT-Style Practice Tests',
    description:
      'Timed computer-based practice simulations modelled on real examination interfaces—complete with question palettes, review flags, and clear score analysis.',
    actionLabel: 'Open Mock Tests',
    view: 'tests',
  },
  {
    number: '05',
    title: 'AIAPGET & Competitive Examination Preparation',
    description:
      'Disciplined preparation pathways combining previous year entrance papers, targeted MCQ practice, and full-length timed mock exams for postgraduate aspirants.',
    actionLabel: 'AIAPGET Prep Hub',
    view: 'aiapget',
  },
  {
    number: '06',
    title: 'A Connected Digital Learning Ecosystem',
    description:
      'A calm, unified academic space where curriculum tracking, revision bookmarks, study planning, and subject resources work together throughout a student’s journey.',
    actionLabel: 'Open Revision Centre',
    view: 'revision',
  },
];

/**
 * DEDICATED FOUNDER PROFILE PAGE – /founder
 * Full-width editorial architecture inspired by leading international universities
 * and luxury personal branding.
 */
export function FounderProfileView() {
  const { setActiveView, firebaseUser } = useAcademy();

  const handleExplorePlatform = () => {
    setActiveView(firebaseUser ? 'dashboard' : 'home');
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] dark:bg-[#0A1512] text-[#252A27] dark:text-[#E8EDE9] flex flex-col overflow-x-hidden">
      {/* MINIMAL EDITORIAL TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-30 bg-[#F7F5EF]/95 dark:bg-[#0A1512]/95 backdrop-blur-md border-b border-[#123C32]/12 dark:border-[#1E352E]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <BrandMark onClick={() => setActiveView('home')} />
            <span
              aria-hidden="true"
              className="hidden sm:block h-5 w-px bg-[#123C32]/15 dark:bg-white/15"
            />
            <button
              type="button"
              onClick={() => setActiveView('home')}
              className="hidden sm:inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] uppercase text-[#123C32] dark:text-[#D9C495] hover:text-[#0B2923] dark:hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </button>
          </div>

          <nav aria-label="Founder page navigation" className="flex items-center gap-2 sm:gap-5">
            <button
              type="button"
              onClick={() => setActiveView('cbdc')}
              className="hidden md:inline-block text-[13px] font-medium text-[#252A27]/80 dark:text-[#C5D5CD] hover:text-[#123C32] dark:hover:text-white transition-colors cursor-pointer"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => setActiveView('aiapget-pyq')}
              className="hidden md:inline-block text-[13px] font-medium text-[#252A27]/80 dark:text-[#C5D5CD] hover:text-[#123C32] dark:hover:text-white transition-colors cursor-pointer"
            >
              PYQs
            </button>
            <button
              type="button"
              onClick={() => setActiveView('tests')}
              className="hidden md:inline-block text-[13px] font-medium text-[#252A27]/80 dark:text-[#C5D5CD] hover:text-[#123C32] dark:hover:text-white transition-colors cursor-pointer"
            >
              Mock Tests
            </button>
            <ThemeToggleButton />
            <button
              type="button"
              onClick={() => setActiveView('home')}
              className="sm:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3.5 border border-[#123C32]/25 dark:border-[#B69A62]/40 text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#123C32] dark:text-[#E5D3A8] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </button>
            <button
              type="button"
              onClick={handleExplorePlatform}
              className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-5 bg-[#123C32] hover:bg-[#0B2923] dark:bg-[#1B5748] dark:hover:bg-[#154539] text-white text-[11.5px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
            >
              {firebaseUser ? 'Dashboard' : 'Explore'}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* A. EDITORIAL HERO — Balanced Above-the-Fold 45:55 Desktop / Ordered 1-2-3-4 Mobile */}
        <section
          aria-labelledby="founder-profile-title"
          className="bg-[#F7F4EA] dark:bg-[#0A1512] border-b border-[#103D30]/12 dark:border-[#1E352E]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-y-5 md:gap-x-10 lg:gap-x-14 items-center">
              {/* Mobile Order 1 & 2 | Desktop Left Top: Label, Name & Qualification */}
              <div className="md:col-span-6 lg:col-span-5 md:col-start-1 md:row-start-1 md:self-end space-y-3 editorial-fade-in">
                <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C5A45D]">
                  FOUNDER &amp; CREATOR
                </p>

                <h1
                  id="founder-profile-title"
                  className="font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-semibold tracking-[-0.015em] leading-[1.12] text-[#103D30] dark:text-[#F4F2EC]"
                >
                  Dr. Harshika Singh
                </h1>

                <p className="text-[14.5px] sm:text-[15.5px] font-medium tracking-[0.04em] text-[#252A27]/85 dark:text-[#C5D5CD]">
                  BHMS{' '}
                  <span className="text-[#C5A45D] mx-2" aria-hidden="true">
                    |
                  </span>{' '}
                  MD (Hom.) Scholar
                </p>
              </div>

              {/* Mobile Order 3 | Desktop Right (50–55% width): Clean Original Photograph */}
              <div className="md:col-span-6 lg:col-span-7 md:col-start-7 lg:col-start-6 md:row-start-1 md:row-span-2 md:self-center editorial-image-reveal">
                <FounderPortraitFrame
                  priority
                  className="max-w-[440px] sm:max-w-[470px] lg:max-w-[500px] mx-auto md:ml-auto md:mr-0"
                />
              </div>

              {/* Mobile Order 4 | Desktop Left Bottom: Subtle Gold Divider & Introductory Statement */}
              <div className="md:col-span-6 lg:col-span-5 md:col-start-1 md:row-start-2 md:self-start space-y-5 editorial-fade-in-delay">
                <div aria-hidden="true" className="w-14 h-px bg-[#C5A45D]" />

                <blockquote className="text-[16px] sm:text-[17.5px] leading-[1.7] text-[#252A27]/90 dark:text-[#DCE5DF] max-w-[44ch]">
                  &ldquo;An initiative driven by the belief that quality education, accessible
                  resources and the right guidance can transform the AYUSH learning journey.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* B. MY JOURNEY */}
        <section
          aria-labelledby="founder-journey-heading"
          className="bg-white dark:bg-[#0E1C18] border-b border-[#103D30]/10 dark:border-[#1E352E]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              <div className="lg:col-span-4 space-y-3.5">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A45D]">
                  01 &mdash; MY JOURNEY
                </p>
                <h2
                  id="founder-journey-heading"
                  className="font-serif text-[28px] sm:text-[34px] font-semibold leading-[1.16] tracking-[-0.015em] text-[#103D30] dark:text-[#F4F2EC]"
                >
                  The Journey Behind the Vision
                </h2>
                <div aria-hidden="true" className="w-12 h-px bg-[#C5A45D]" />
              </div>

              <div className="lg:col-span-8 space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#252A27] dark:text-[#D1DDD7] max-w-[64ch]">
                <p>
                  My academic journey in Homoeopathy—from undergraduate study in BHMS to continuing
                  postgraduate scholarship as an MD (Hom.) Scholar—has shaped a deep respect for
                  both the classical foundations of the discipline and the evolving academic needs
                  of today&apos;s students.
                </p>
                <p className="text-[#252A27]/85 dark:text-[#B9C9C1]">
                  Along the way, one challenge stood out consistently: sincere AYUSH learners often
                  spend as much energy searching for reliable syllabus frameworks, authentic
                  previous year papers, and structured notes as they do studying the subjects
                  themselves. Important resources existed, yet they remained fragmented across
                  disconnected sources.
                </p>
                <p className="text-[#252A27]/85 dark:text-[#B9C9C1]">
                  That experience inspired a quiet, purposeful commitment—to build an organised,
                  dependable academic home where students can focus on understanding, disciplined
                  practice, and steady intellectual growth. AYUSH UNIVERSE is the expression of that
                  commitment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* C. WHY I CREATED AYUSH UNIVERSE — Editorial Typographic Index */}
        <section
          aria-labelledby="why-ayush-heading"
          className="bg-[#F7F4EA] dark:bg-[#0A1512] border-b border-[#103D30]/12 dark:border-[#1E352E]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-12 sm:mb-14">
              <div className="lg:col-span-5 space-y-3.5">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A45D]">
                  02 &mdash; WHY I CREATED AYUSH UNIVERSE
                </p>
                <h2
                  id="why-ayush-heading"
                  className="font-serif text-[28px] sm:text-[34px] font-semibold leading-[1.16] tracking-[-0.015em] text-[#103D30] dark:text-[#F4F2EC]"
                >
                  A Vision That Became a Platform
                </h2>
                <div aria-hidden="true" className="w-12 h-px bg-[#C5A45D]" />
              </div>

              <div className="lg:col-span-7 flex items-end">
                <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#252A27]/85 dark:text-[#C0CFC8] max-w-[58ch]">
                  AYUSH UNIVERSE was created to bring essential academic resources together within a
                  single, thoughtfully structured platform—supporting students from their first
                  professional year through competitive postgraduate examinations.
                </p>
              </div>
            </div>

            <ol className="border-t border-[#103D30]/15 dark:border-white/12 divide-y divide-[#103D30]/12 dark:divide-white/10">
              {PLATFORM_PILLARS.map((item) => (
                <li key={item.number} className="py-6 sm:py-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 items-baseline">
                    <div className="lg:col-span-1">
                      <span className="font-mono text-[13px] font-medium tracking-[0.12em] text-[#C5A45D]">
                        {item.number}
                      </span>
                    </div>

                    <div className="lg:col-span-4">
                      <h3 className="font-serif text-[20px] sm:text-[22px] font-semibold text-[#103D30] dark:text-[#F4F2EC] leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#252A27]/82 dark:text-[#B9C9C1]">
                        {item.description}
                      </p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right pt-1 lg:pt-0">
                      <button
                        type="button"
                        onClick={() => setActiveView(item.view)}
                        className="group inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#103D30] dark:text-[#DFC487] hover:text-[#C5A45D] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* D. MY VISION & E. MY MISSION — Typography-Led Split */}
        <section
          aria-label="Vision and Mission"
          className="bg-white dark:bg-[#0E1C18] border-b border-[#103D30]/10 dark:border-[#1E352E]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">
              {/* Vision */}
              <div className="lg:col-span-6 lg:pr-14 space-y-5">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A45D]">
                  03 &mdash; MY VISION
                </p>
                <div aria-hidden="true" className="w-12 h-px bg-[#C5A45D]" />
                <blockquote className="font-serif text-[22px] sm:text-[26px] leading-[1.52] text-[#103D30] dark:text-[#F4F2EC]">
                  &ldquo;To build a trusted digital learning ecosystem where every AYUSH student can
                  access quality educational resources, discover opportunities and move forward with
                  confidence.&rdquo;
                </blockquote>
              </div>

              {/* Mission */}
              <div className="lg:col-span-6 lg:pl-14 lg:border-l border-[#C5A45D]/40 pt-10 lg:pt-0 border-t lg:border-t-0 space-y-5">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A45D]">
                  04 &mdash; MY MISSION
                </p>
                <div aria-hidden="true" className="w-12 h-px bg-[#C5A45D]" />
                <blockquote className="font-serif text-[22px] sm:text-[26px] leading-[1.52] text-[#103D30] dark:text-[#F4F2EC]">
                  &ldquo;To make AYUSH education more organised, accessible and student-focused
                  through meaningful digital resources, structured learning and technology.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* F. PERSONAL SIGNATURE — Understated Visual Branding Element */}
        <section
          aria-label="Founder signature"
          className="bg-[#F7F4EA] dark:bg-[#0B1714] border-b border-[#103D30]/12 dark:border-[#1E352E]"
        >
          <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-14 sm:py-18 text-center">
            <p
              aria-label="Dr. Harshika Singh"
              className="font-signature text-[40px] sm:text-[48px] leading-none text-[#103D30] dark:text-[#DFC487] select-none"
            >
              Dr. Harshika Singh
            </p>
            <div aria-hidden="true" className="w-20 h-px bg-[#C5A45D]/70 mx-auto my-4" />
            <p className="text-[12px] font-medium tracking-[0.22em] uppercase text-[#252A27]/80 dark:text-[#C5D5CD]">
              Founder &amp; Creator
            </p>
            <p className="text-[11.5px] font-semibold tracking-[0.28em] uppercase text-[#103D30] dark:text-[#C5A45D] mt-1.5">
              AYUSH UNIVERSE
            </p>
          </div>
        </section>

        {/* G. EXPLORE AYUSH UNIVERSE — Full-Width Deep Forest Green Closing Section */}
        <section
          aria-labelledby="founder-closing-heading"
          className="w-full bg-[#103D30] dark:bg-[#0B2B22] text-white border-t border-[#C5A45D]/35"
        >
          <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-22 text-center space-y-7">
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#DFC487]">
              AYUSH UNIVERSE
            </p>

            <h2
              id="founder-closing-heading"
              className="font-serif text-[26px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.22] tracking-[-0.015em] text-white max-w-[26ch] mx-auto"
            >
              One Platform. Endless Possibilities. A Stronger AYUSH Learning Community.
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleExplorePlatform}
                className="group inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 bg-[#F7F4EA] hover:bg-white text-[#103D30] text-[12px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC487]"
              >
                <span>EXPLORE AYUSH UNIVERSE</span>
                <ArrowRight className="w-4 h-4 text-[#C5A45D] transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 border border-white/25 hover:border-[#DFC487]/70 text-white/90 hover:text-white text-[12px] font-medium tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN ACADEMIC INSTITUTIONAL FOOTER (Zero Clinic / Wellness Branding) */}
      <footer className="bg-[#0B2B22] text-white border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-9 space-y-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <BrandMark onClick={() => setActiveView('home')} inverted />
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#C5A45D] mt-2">
                An Educational Initiative by Dr. Harshika Singh
              </p>
            </div>

            <nav
              aria-label="Founder page footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-white/80"
            >
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="hover:text-[#DFC487] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => setActiveView('cbdc')}
                className="hover:text-[#DFC487] transition-colors cursor-pointer"
              >
                Curriculum
              </button>
              <button
                type="button"
                onClick={() => setActiveView('university-pyqs')}
                className="hover:text-[#DFC487] transition-colors cursor-pointer"
              >
                PYQs
              </button>
              <button
                type="button"
                onClick={() => setActiveView('tests')}
                className="hover:text-[#DFC487] transition-colors cursor-pointer"
              >
                Mock Tests
              </button>
              <button
                type="button"
                onClick={() => setActiveView('contact')}
                className="hover:text-[#DFC487] transition-colors cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => setActiveView('legal')}
                className="hover:text-[#DFC487] transition-colors cursor-pointer"
              >
                Policies
              </button>
            </nav>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-white/55">
            <p>&copy; {new Date().getFullYear()} AYUSH UNIVERSE. All rights reserved.</p>
            <p className="font-serif italic text-[#DFC487]/85">
              Building a more accessible and connected future for AYUSH education.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
