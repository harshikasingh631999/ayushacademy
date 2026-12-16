import type React from 'react';
import { ArrowRight, Check, CheckCircle2, Lock } from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  INTEGRATED_LEARNING_FEATURES,
  type AcademicProgramIconKey,
} from '../data/academicPrograms';
import type { AppView } from '../types/academy';
import { useAcademy } from '../context/AcademyContext';
import {
  isCourseEffectivelyLocked,
  PROGRAM_VIEW_TO_COURSE_ID,
} from '../types/edtech';

interface AcademicProgramsSectionProps {
  onNavigateView?: (view: AppView) => void;
}

/**
 * Six bespoke minimal academic emblems rendered in institutional navy & subtle gold.
 */
export function AcademicProgramEmblem({
  iconKey,
  className = 'w-6 h-6',
}: {
  iconKey: AcademicProgramIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'foundation':
      // Open classical textbook with golden spine bookmark
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 7.5C4.5 6.4 5.4 5.5 6.5 5.5H11.5C12.9 5.5 14 6.6 14 8V21.5C14 20.4 13.1 19.5 12 19.5H6.5C5.4 19.5 4.5 18.6 4.5 17.5V7.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 7.5C23.5 6.4 22.6 5.5 21.5 5.5H16.5C15.1 5.5 14 6.6 14 8V21.5C14 20.4 14.9 19.5 16 19.5H21.5C22.6 19.5 23.5 18.6 23.5 17.5V7.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M14 8V22.5" stroke="#C5A45D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="14" cy="4.2" r="1.4" fill="#C5A45D" />
        </svg>
      );

    case 'mastery':
      // Laboratory microscope silhouette with gold lens accent
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M7 22.5H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M11 22.5V19.5H17V22.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M15.5 6.5L12 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M14.3 5.2L17.4 6.8L15.4 10.8L12.3 9.2L14.3 5.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 10.5C18.5 11.4 20 13.8 19.6 16.5C19.3 18.3 17.8 19.5 16 19.5"
            stroke="#C5A45D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M8.5 16.5H15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case 'clinical':
      // Refined clinical stethoscope with gold bell
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 5.5V11C7 14 9.2 16.2 12 16.2C14.8 16.2 17 14 17 11V5.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M5.5 5.5H8.5M15.5 5.5H18.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 16.2V18.5C12 21 14 23 16.5 23C19 23 21 21 21 18.5V15.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="21" cy="13.5" r="2.6" stroke="#C5A45D" strokeWidth="1.8" />
          <circle cx="21" cy="13.5" r="1" fill="#C5A45D" />
        </svg>
      );

    case 'excellence':
      // Academic graduation cap with gold tassel
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 6L24 11L14 16L4 11L14 6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 13.3V18.2C8 19.8 10.7 21.5 14 21.5C17.3 21.5 20 19.8 20 18.2V13.3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M22.5 11.8V18" stroke="#C5A45D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="22.5" cy="19.3" r="1.4" fill="#C5A45D" />
        </svg>
      );

    case 'bridge':
      // Architectural bridge arch with ascending gold trajectory chevron
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 19.5H24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M6 19.5C7.2 14.2 10.3 11.5 14 11.5C17.7 11.5 20.8 14.2 22 19.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M9.5 19.5V15.5M14 19.5V11.8M18.5 19.5V15.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M10.5 8.8L14 5.5L17.5 8.8"
            stroke="#C5A45D"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'aiapget':
      // Precision national rank target with gold bullseye & trajectory arrow
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="13.5" cy="14.5" r="8.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="13.5" cy="14.5" r="4.8" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="13.5" cy="14.5" r="1.8" fill="#C5A45D" />
          <path
            d="M15.2 12.8L22.5 5.5"
            stroke="#C5A45D"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M19 5.5H22.5V9"
            stroke="#C5A45D"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export const AcademicProgramsSection: React.FC<AcademicProgramsSectionProps> = ({
  onNavigateView,
}) => {
  const { edtechCourses, setActiveView } = useAcademy();

  const courseById = new Map(edtechCourses.map((c) => [c.id, c]));
  const unlockedProgramsCount = ACADEMIC_PROGRAMS.filter((p) => {
    const live = courseById.get(PROGRAM_VIEW_TO_COURSE_ID[p.id]);
    return live ? !isCourseEffectivelyLocked(live) : false;
  }).length;

  const openProgram = (view: AppView) => {
    if (onNavigateView) {
      onNavigateView(view);
    } else {
      setActiveView(view);
    }
  };

  return (
    <section
      id="academic-programs"
      aria-labelledby="academic-programs-heading"
      className="scroll-mt-24 bg-white dark:bg-[#0B1622] border-y border-[#0F2744]/10 dark:border-[#C5A45D]/20 py-14 sm:py-18 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C5A45D]"
            />
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#9A772F] dark:text-[#DFC487]">
              Integrated Academic Architecture
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C5A45D]"
            />
          </div>

          <h2
            id="academic-programs-heading"
            className="font-serif text-[28px] sm:text-[36px] lg:text-[40px] font-bold tracking-[-0.015em] leading-[1.15] text-[#0F2744] dark:text-[#F5F7FA]"
          >
            Integrated BHMS + AIAPGET Programs
          </h2>

          <p className="mt-3 text-[15px] sm:text-[16.5px] leading-[1.6] text-[#42546A] dark:text-[#B9C7D8] max-w-[64ch] mx-auto">
            Master Your University Curriculum. Prepare for AIAPGET. All in One Learning Journey.
          </p>
        </div>

        {/* Unified Integrated Learning Features Overview Band */}
        <div className="mb-10 rounded-[18px] bg-[#FAFBFD] dark:bg-[#0F1E2E] border border-[#0F2744]/12 dark:border-[#C5A45D]/25 px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#0F2744]/10 dark:border-white/10">
            <div>
              <h3 className="font-serif text-[17px] sm:text-[18.5px] font-bold text-[#0F2744] dark:text-white">
                Integrated Learning Features Across Every Program
              </h3>
              <p className="text-[12.5px] text-[#5B6E84] dark:text-[#9CB0C6] mt-0.5">
                Synchronizing NCH CBDC University Syllabus Excellence with Competitive AIAPGET Mastery
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-md bg-[#0F2744] dark:bg-[#173252] text-[#DFC487] border border-[#C5A45D]/55 text-[11px] font-bold tracking-[0.09em] uppercase shrink-0">
              {unlockedProgramsCount === 0 ? (
                <>
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  All 6 Programs &middot; Coming Soon
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  {unlockedProgramsCount} Live &middot; {ACADEMIC_PROGRAMS.length - unlockedProgramsCount} Coming Soon
                </>
              )}
            </span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5">
            {INTEGRATED_LEARNING_FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-[#22354A] dark:text-[#DCE5F0]"
              >
                <span className="mt-[2px] w-4 h-4 rounded-full bg-[#C5A45D]/20 text-[#9A772F] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.8} />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 6-Card Balanced Responsive Grid: 3 Cards × 2 Rows on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACADEMIC_PROGRAMS.map((program) => {
            const isTargetProgram = program.id === 'course-aiapget';
            const liveCourse = courseById.get(PROGRAM_VIEW_TO_COURSE_ID[program.id]);
            const locked = liveCourse ? isCourseEffectivelyLocked(liveCourse) : true;
            const badgeText = locked ? program.statusBadge : 'ENROLLING NOW';
            const displayTitle = liveCourse?.title || program.title;
            const displayDesc = liveCourse?.description || program.description;
            const displayDuration = liveCourse?.durationLabel || program.durationLabel;

            return (
              <article
                key={program.id}
                aria-label={
                  locked
                    ? `${displayTitle} — Coming Soon, Enrollment Locked`
                    : `${displayTitle} — Open for Enrollment`
                }
                className={`group relative flex flex-col justify-between rounded-[20px] p-6 sm:p-7 transition-all duration-200 ${
                  isTargetProgram
                    ? 'bg-gradient-to-b from-[#FAFBFD] to-[#F3F7FC] dark:from-[#102236] dark:to-[#0E1D2F] border border-[#0F2744]/20 dark:border-[#C5A45D]/40 shadow-[0_14px_34px_-22px_rgba(15,39,68,0.2)]'
                    : 'bg-white dark:bg-[#0F1E2E] border border-[#0F2744]/12 dark:border-slate-800 shadow-[0_12px_30px_-22px_rgba(15,39,68,0.16)]'
                }`}
              >
                {/* Top institutional gold hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#C5A45D] to-transparent opacity-65"
                />

                <div>
                  {/* Top Row: Emblem + Live Lock / Open Badge */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="relative w-12 h-12 rounded-2xl bg-[#F3F6FA] dark:bg-[#162B42] border border-[#0F2744]/12 dark:border-[#C5A45D]/35 text-[#0F2744] dark:text-[#E5EDF7] flex items-center justify-center shrink-0">
                      <AcademicProgramEmblem iconKey={program.iconKey} className="w-6 h-6" />
                      {locked && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#0F2744] dark:bg-[#1B3A63] border border-[#DFC487] text-[#DFC487] flex items-center justify-center shadow-sm"
                        >
                          <Lock className="w-2.5 h-2.5" strokeWidth={2.4} />
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-bold tracking-[0.11em] uppercase shadow-xs ${
                          locked
                            ? 'bg-[#0F2744] dark:bg-[#173252] text-[#DFC487] border border-[#C5A45D]/65'
                            : 'bg-emerald-700 text-white border border-emerald-500/40'
                        }`}
                      >
                        {locked ? (
                          <Lock className="w-3 h-3" strokeWidth={2.4} aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" strokeWidth={2.4} aria-hidden="true" />
                        )}
                        <span>{badgeText}</span>
                      </span>
                      <span className="text-[11.5px] font-medium text-[#5B6E84] dark:text-[#9CB0C6]">
                        <span className="font-semibold text-[#9A772F] dark:text-[#DFC487] tabular-nums">
                          {program.orderLabel}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#C5A45D]">
                          &middot;
                        </span>
                        <span>{program.stageLabel}</span>
                      </span>
                    </div>
                  </div>

                  {/* Course Title & Visible Description */}
                  <h3 className="font-serif text-[20px] sm:text-[21px] font-bold tracking-[-0.01em] leading-[1.28] text-[#0F2744] dark:text-white">
                    {displayTitle}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4A5C71] dark:text-[#B5C4D6]">
                    {displayDesc}
                  </p>

                  {/* Hairline Divider */}
                  <div
                    aria-hidden="true"
                    className="my-5 h-px bg-gradient-to-r from-[#0F2744]/10 via-[#C5A45D]/35 to-transparent dark:from-white/10 dark:via-[#C5A45D]/30"
                  />

                  {/* Visible Integrated Course Features */}
                  <ul className="space-y-2.5">
                    {program.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.48] text-[#22354A] dark:text-[#DCE5F0]"
                      >
                        <span className="mt-[2.5px] w-4 h-4 rounded-full bg-[#C5A45D]/18 dark:bg-[#C5A45D]/20 text-[#9A772F] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5" strokeWidth={2.8} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer — Locked by default, interactive only when unlocked & published by Admin */}
                <div className="mt-6 pt-5 border-t border-[#0F2744]/8 dark:border-white/8 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[#5B6E84] dark:text-[#96ABC2]">
                    <span className="font-medium truncate">{displayDuration}</span>
                    {locked ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#9A772F] dark:text-[#DFC487] shrink-0">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                        Locked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        Open
                      </span>
                    )}
                  </div>

                  {locked ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="w-full inline-flex items-center justify-center gap-2 h-[42px] px-5 rounded-xl bg-[#EEF2F7] dark:bg-[#15273B] text-[#4C6078] dark:text-[#93A8C0] text-[13px] font-semibold border border-[#0F2744]/15 dark:border-[#C5A45D]/25 cursor-not-allowed select-none"
                    >
                      <Lock className="w-3.5 h-3.5 text-[#9A772F] dark:text-[#DFC487]" aria-hidden="true" />
                      <span>Coming Soon &middot; Enrollment Locked</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openProgram(program.id)}
                      className="w-full inline-flex items-center justify-center gap-2 h-[42px] px-5 rounded-xl bg-[#0F2744] hover:bg-[#183B66] text-white text-[13px] font-semibold border border-[#C5A45D]/40 cursor-pointer transition-colors"
                    >
                      <span>Explore Program &amp; Enroll</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#DFC487]" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
