import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  Loader2,
  Lock,
  Target,
} from 'lucide-react';
import {
  ACADEMIC_PROGRAM_BY_ID,
  ACADEMIC_PROGRAMS,
  INTEGRATED_LEARNING_FEATURES,
  type AcademicProgramViewId,
} from '../data/academicPrograms';
import { AcademicProgramEmblem } from './AcademicProgramsSection';
import { useAcademy } from '../context/AcademyContext';
import {
  AIAPGET_SUBJECT_BLUEPRINT,
  BHMS_SUBJECTS,
} from '../types/academy';
import {
  isCourseEffectivelyLocked,
  PROGRAM_VIEW_TO_COURSE_ID,
} from '../types/edtech';
import { requestEdTechCourseEnrollment } from '../lib/edtechService';

interface AcademicProgramDetailViewProps {
  programId: AcademicProgramViewId;
}

export const AcademicProgramDetailView: React.FC<AcademicProgramDetailViewProps> = ({
  programId,
}) => {
  const {
    setActiveView,
    edtechCourses,
    firebaseUser,
    profile,
    openAuthModal,
    showToast,
  } = useAcademy();
  const [submitting, setSubmitting] = useState(false);
  const [requested, setRequested] = useState(false);

  const program = ACADEMIC_PROGRAM_BY_ID[programId];
  const liveCourse = edtechCourses.find(
    (c) => c.id === PROGRAM_VIEW_TO_COURSE_ID[programId]
  );
  const locked = liveCourse ? isCourseEffectivelyLocked(liveCourse) : true;
  const yearSubjects = program.profYear
    ? BHMS_SUBJECTS.filter((s) => s.profYear === program.profYear)
    : [];

  const handleRequestEnrollment = async () => {
    if (locked || !liveCourse) return;
    if (!firebaseUser) {
      openAuthModal('login', { stayOnCurrentView: true });
      return;
    }
    setSubmitting(true);
    try {
      await requestEdTechCourseEnrollment(
        {
          uid: firebaseUser.uid,
          fullName: profile?.fullName || firebaseUser.displayName || 'Student',
          email: profile?.email || firebaseUser.email || '',
        },
        liveCourse
      );
      setRequested(true);
      showToast('Enrollment request submitted. Track approval in your Student Portal.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveView('home')}
          className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0F2744] dark:text-[#DFC487] hover:underline underline-offset-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Integrated Programs
        </button>

        <nav
          aria-label="Course breadcrumb"
          className="flex items-center gap-2 text-[12.5px] text-[#5B6E84] dark:text-[#9CB0C6]"
        >
          <button
            type="button"
            onClick={() => setActiveView('home')}
            className="hover:text-[#0F2744] dark:hover:text-white cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span>Integrated BHMS + AIAPGET Programs</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#0F2744] dark:text-[#F5F7FA]">
            {program.shortTitle}
          </span>
        </nav>
      </div>

      {/* Institutional Navy & Gold Locked Course Hero */}
      <section className="relative overflow-hidden rounded-[22px] bg-[#0F2744] dark:bg-[#0C1D33] text-white border border-[#C5A45D]/40 p-6 sm:p-8 lg:p-10 shadow-[0_20px_44px_-24px_rgba(15,39,68,0.65)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-72 h-72 bg-[radial-gradient(circle_at_top_right,rgba(197,164,93,0.18),transparent_68%)]"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-2xl bg-white/10 border border-[#C5A45D]/45 text-[#DFC487] flex items-center justify-center shrink-0">
                <AcademicProgramEmblem iconKey={program.iconKey} className="w-6 h-6" />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#0F2744] border border-[#DFC487] text-[#DFC487] flex items-center justify-center"
                >
                  <Lock className="w-2.5 h-2.5" strokeWidth={2.4} />
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-bold tracking-[0.11em] uppercase ${
                  locked ? 'bg-[#DFC487] text-[#0F2744]' : 'bg-emerald-500 text-[#062319]'
                }`}
              >
                {locked ? (
                  <Lock className="w-3 h-3" strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-3 h-3" strokeWidth={2.5} aria-hidden="true" />
                )}
                {locked ? program.statusBadge : 'ENROLLING NOW'}
              </span>

              <div className="text-[12.5px] text-white/80">
                <span className="font-semibold text-[#DFC487]">{program.orderLabel}</span>
                <span aria-hidden="true" className="mx-2 text-[#C5A45D]/70">
                  &middot;
                </span>
                <span>{program.stageLabel}</span>
              </div>
            </div>

            <h1 className="font-serif text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.14] tracking-[-0.015em] text-white">
              {liveCourse?.title || program.title}
            </h1>

            <p className="mt-2.5 font-serif italic text-[17px] sm:text-[19px] text-[#DFC487]">
              {liveCourse?.subtitle || program.subtitle}
            </p>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85 max-w-[68ch]">
              {program.overviewParagraph}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {locked ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-xl bg-white/12 text-white/75 border border-[#C5A45D]/45 text-[14px] font-semibold cursor-not-allowed select-none"
                >
                  <Lock className="w-4 h-4 text-[#DFC487]" aria-hidden="true" />
                  <span>Coming Soon &middot; Enrollment &amp; Access Locked</span>
                </button>
              ) : requested ? (
                <button
                  type="button"
                  onClick={() => setActiveView('dashboard')}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[14px] font-semibold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Enrollment Requested · Open Student Portal</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleRequestEnrollment()}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-xl bg-[#DFC487] hover:bg-[#EBD29B] text-[#0F2744] text-[14px] font-bold cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Request Course Enrollment</span>
                </button>
              )}
            </div>
          </div>

          {/* Program Summary Metadata Panel */}
          <div className="lg:w-[300px] shrink-0 rounded-2xl bg-white/8 border border-white/15 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11.5px] font-semibold text-[#DFC487] tracking-wide">
                Access Status
              </span>
              <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#DFC487] uppercase tracking-wider">
                {locked ? (
                  <>
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    Coming Soon
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-emerald-300" aria-hidden="true" />
                    <span className="text-emerald-300">Open</span>
                  </>
                )}
              </span>
            </div>
            <div className="h-px bg-white/12" />
            <div>
              <p className="text-[11.5px] font-semibold text-[#DFC487] tracking-wide">
                Examination Focus
              </p>
              <p className="text-[13.5px] text-white/90 leading-snug mt-1">
                {program.examFocus}
              </p>
            </div>
            <div className="h-px bg-white/12" />
            <div className="grid grid-cols-2 gap-3 text-left">
              <div>
                <p className="text-[11.5px] text-white/65">Coverage</p>
                <p className="text-[17px] font-bold text-white tabular-nums mt-0.5">
                  {program.profYear ? `${yearSubjects.length} Subjects` : '12 Subjects'}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-white/65">Enrollment</p>
                <p className="text-[17px] font-bold text-[#DFC487] mt-0.5">
                  {locked ? 'Locked' : 'Open'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Features & Academic Outcomes (Fully Visible Preview) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-[20px] bg-white dark:bg-[#0F1E2E] border border-[#0F2744]/12 dark:border-slate-800 p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-4">
            <Layers className="w-5 h-5 text-[#9A772F] dark:text-[#DFC487]" />
            <h2 className="font-serif text-[21px] font-bold text-[#0F2744] dark:text-white">
              Integrated Program Features
            </h2>
          </div>

          <ul className="space-y-3">
            {INTEGRATED_LEARNING_FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-[14px] leading-[1.55] text-[#22354A] dark:text-[#DCE5F0]"
              >
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#C5A45D]/18 text-[#9A772F] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" strokeWidth={2.75} />
                </span>
                <span className="font-medium">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 rounded-[20px] bg-white dark:bg-[#0F1E2E] border border-[#0F2744]/12 dark:border-slate-800 p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-4">
            <Target className="w-5 h-5 text-[#9A772F] dark:text-[#DFC487]" />
            <h2 className="font-serif text-[21px] font-bold text-[#0F2744] dark:text-white">
              Key Academic Outcomes
            </h2>
          </div>

          <ul className="space-y-3">
            {program.learningOutcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#42546A] dark:text-[#B9C7D8]"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C5A45D] shrink-0" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Read-Only Curriculum Preview (Locked Access) */}
      <section className="rounded-[20px] bg-white dark:bg-[#0F1E2E] border border-[#0F2744]/12 dark:border-slate-800 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#9A772F] dark:text-[#DFC487] mb-1">
              <BookOpen className="w-4 h-4" />
              <span>
                {program.profYear
                  ? 'Official NCH CBDC Subject Structure Preview'
                  : 'Official NTA 120-Question Subject Blueprint Preview'}
              </span>
            </div>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#0F2744] dark:text-white">
              {program.profYear
                ? `Subjects Covered in ${program.shortTitle}`
                : 'Complete AIAPGET Subject Weightage'}
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F2744] dark:bg-[#173252] text-[#DFC487] border border-[#C5A45D]/55 text-[11px] font-bold tracking-[0.1em] uppercase self-start sm:self-auto">
            <Lock className="w-3 h-3" aria-hidden="true" />
            Coming Soon &middot; Locked
          </span>
        </div>

        {program.profYear ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {yearSubjects.map((subject) => (
              <div
                key={subject.code}
                className="rounded-2xl border border-[#0F2744]/10 dark:border-slate-800 bg-[#FAFBFD] dark:bg-[#13263B]/70 p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[#5B6E84] dark:text-[#9CB0C6]">
                    <span className="font-mono font-semibold text-[#9A772F] dark:text-[#DFC487]">
                      {subject.officialCode || subject.code}
                    </span>
                    {subject.aiapgetWeightage > 0 && (
                      <span className="tabular-nums">
                        AIAPGET Weightage: {subject.aiapgetWeightage} Qs
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-[17px] font-bold text-[#0F2744] dark:text-white mt-1.5 leading-snug">
                    {subject.name}
                  </h3>
                  <p className="text-[12.5px] text-[#4A5C71] dark:text-[#B5C4D6] mt-1.5 leading-[1.5]">
                    {subject.nchPaperStructure}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[12px] font-semibold text-[#5B6E84] dark:text-[#9CB0C6] pt-2 border-t border-[#0F2744]/8 dark:border-white/8">
                  <span>{subject.teachingHours || 'NCH CBDC Aligned'}</span>
                  <span className="inline-flex items-center gap-1 text-[#9A772F] dark:text-[#DFC487]">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    Coming Soon
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#0F2744]/12 dark:border-slate-800 text-[12px] font-semibold text-[#5B6E84] dark:text-[#9CB0C6]">
                  <th className="py-3 pr-4">BHMS Subject</th>
                  <th className="py-3 px-4 text-right">Questions</th>
                  <th className="py-3 px-4 text-right">Maximum Marks</th>
                  <th className="py-3 pl-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0F2744]/8 dark:divide-slate-800/80">
                {AIAPGET_SUBJECT_BLUEPRINT.map((row) => (
                  <tr key={row.subject}>
                    <td className="py-3 pr-4 font-semibold text-[#0F2744] dark:text-white">
                      {row.subject}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-[#42546A] dark:text-[#B9C7D8]">
                      {row.questions} Qs
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums font-semibold text-[#9A772F] dark:text-[#DFC487]">
                      {row.marks} Marks
                    </td>
                    <td className="py-3 pl-4 text-right">
                      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5B6E84] dark:text-[#9CB0C6]">
                        <Lock className="w-3 h-3 text-[#9A772F] dark:text-[#DFC487]" aria-hidden="true" />
                        Coming Soon
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Other Locked Integrated Programs Overview */}
      <section className="space-y-4">
        <h2 className="font-serif text-[20px] font-bold text-[#0F2744] dark:text-white">
          Other Integrated BHMS + AIAPGET Programs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACADEMIC_PROGRAMS.filter((p) => p.id !== program.id).map((other) => (
            <div
              key={other.id}
              className="rounded-2xl bg-white dark:bg-[#0F1E2E] border border-[#0F2744]/12 dark:border-slate-800 p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11.5px] font-semibold text-[#9A772F] dark:text-[#DFC487]">
                    {other.orderLabel}
                  </p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0F2744] text-[#DFC487] text-[10px] font-bold tracking-wider uppercase">
                    <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                    Coming Soon
                  </span>
                </div>
                <p className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-white mt-1.5 leading-snug">
                  {other.title}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#5B6E84] dark:text-[#9CB0C6]">
                <Lock className="w-3 h-3 text-[#9A772F] dark:text-[#DFC487]" aria-hidden="true" />
                <span>Enrollment Locked</span>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
