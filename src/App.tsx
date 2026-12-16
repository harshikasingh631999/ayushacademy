import { useEffect } from 'react';
import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingPage } from './components/LandingPage';
import { WorkspaceShell } from './components/WorkspaceShell';
import { StudentDashboardView } from './components/StudentDashboardView';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { StudentOnboardingWizard } from './components/StudentOnboardingWizard';
import { CbdcExplorerView } from './components/CbdcExplorerView';
import { DigitalNotesView } from './components/DigitalNotesView';
import { McqPracticeView } from './components/McqPracticeView';
import { PyqBankView } from './components/PyqBankView';
import { AiapgetPyqView } from './components/AiapgetPyqView';
import { UniversityPyqView } from './components/UniversityPyqView';
import { ThirdBhmsSurgeryPyqSection } from './components/ThirdBhmsSurgeryPyqSection';
import { ThirdBhmsOrganonPyqSection } from './components/ThirdBhmsOrganonPyqSection';
import { FinalBhmsPyqSection } from './components/FinalBhmsPyqSection';
import { TestEngineView } from './components/TestEngineView';
import { AiapgetPrepView } from './components/AiapgetPrepView';
import { NtetSectionView } from './components/ntet/NtetSectionView';
import {
  ClinicalCaseLearningView,
  PracticalVivaView,
  UniversityExamPrepView,
} from './components/ClinicalAndExamViews';
import { AcademicPlannerView, RevisionCentreView } from './components/RevisionAndPlannerViews';
import { AiStudyAssistantView, DoubtSupportView } from './components/DoubtsAndAiViews';
import { AdminConsoleView } from './components/FacultyAdminStudioViews';
import { FacultyPortalView } from './components/faculty/FacultyPortalView';
import {
  AboutContactView,
  FacultyDirectoryView,
  LegalPoliciesView,
} from './components/InstitutionalViews';
import { FounderProfileView } from './components/FounderSection';
import { AyushAssistantWidget } from './components/AyushAssistantWidget';
import { AuthModal } from './components/AuthModal';
import { AcademicProgramDetailView } from './components/AcademicProgramDetailView';
import { isAcademicProgramView } from './data/academicPrograms';
import { applyRouteSeoMetadata } from './lib/seoMeta';

function AcademyRouter() {
  const {
    authReady,
    activeView,
    setActiveView,
    curriculumRoute,
    firebaseUser,
    profile,
    isAdmin,
    isSuperAdmin,
    accountBlockedMessage,
    clearAccountBlockedMessage,
    openAuthModal,
    manualOnboardingOpen,
    setManualOnboardingOpen,
    toastMessage,
  } = useAcademy();

  useEffect(() => {
    applyRouteSeoMetadata(activeView, curriculumRoute);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeView, curriculumRoute]);

  const isPrivilegedAdmin = isAdmin || isSuperAdmin;
  const needsFirstTimeOnboarding = Boolean(
    firebaseUser && profile && !profile.onboardingCompleted && !isPrivilegedAdmin
  );
  const showOnboardingWizard =
    !isPrivilegedAdmin && (needsFirstTimeOnboarding || manualOnboardingOpen);

  const blockedBanner = accountBlockedMessage ? (
    <div
      role="alert"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[95] w-[92vw] max-w-xl bg-red-700 text-white px-4 py-3 rounded-xl shadow-2xl border border-red-500 flex items-start justify-between gap-3 no-print"
    >
      <div className="text-xs leading-relaxed font-medium">{accountBlockedMessage}</div>
      <button
        type="button"
        onClick={clearAccountBlockedMessage}
        className="text-xs font-bold px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 shrink-0 cursor-pointer"
      >
        Dismiss
      </button>
    </div>
  ) : null;

  if (activeView === 'admin') {
    return (
      <>
        {blockedBanner}
        {!authReady ? (
          <div className="min-h-screen bg-[#F4F8F5] dark:bg-[#0D1612] flex items-center justify-center px-4">
            <div className="bg-white dark:bg-[#13201B] border border-[#DCEAE0] dark:border-[#243B32] rounded-2xl px-8 py-6 text-center shadow-sm">
              <div className="w-8 h-8 border-2 border-[#0E4D37] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm font-semibold text-[#112A22] dark:text-[#ECF5F0]">
                Verifying Administrator Session...
              </p>
            </div>
          </div>
        ) : isPrivilegedAdmin && firebaseUser && profile ? (
          <AdminConsoleView />
        ) : (
          <div className="min-h-screen bg-[#F4F8F5] dark:bg-[#0D1612] flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white dark:bg-[#13201B] border border-[#DCEAE0] dark:border-[#243B32] rounded-2xl p-8 text-center shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 flex items-center justify-center mx-auto font-bold text-lg">
                !
              </div>
              <h1 className="font-display text-xl font-bold text-[#112A22] dark:text-[#ECF5F0]">
                Super Admin Access Restricted
              </h1>
              <p className="text-sm text-[#4F6D60] dark:text-[#98B7A9]">
                {firebaseUser
                  ? 'Your current student account does not have administrator permissions for the Admin Portal.'
                  : 'Please sign in with the authorized Super Admin account to access the Admin Portal.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {!firebaseUser && (
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0E4D37] hover:bg-[#0A3C2A] rounded-xl cursor-pointer"
                  >
                    Sign In as Admin
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveView(firebaseUser ? 'dashboard' : 'home')}
                  className="px-5 py-2.5 text-xs font-semibold text-[#112A22] dark:text-[#ECF5F0] bg-[#EEF5F1] dark:bg-[#1C2F27] hover:bg-[#E1EFE7] rounded-xl cursor-pointer"
                >
                  {firebaseUser ? 'Return to Student Dashboard' : 'Back to Home'}
                </button>
              </div>
            </div>
          </div>
        )}
        <AuthModal />
        {toastMessage && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-[85] max-w-sm bg-[#0E4D37] text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-[#1E7A5D] no-print"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  if (showOnboardingWizard && firebaseUser && profile) {
    return (
      <>
        {blockedBanner}
        <WorkspaceShell onboardingMode>
          <StudentOnboardingWizard
            key={profile.uid}
            canDismiss={!needsFirstTimeOnboarding}
            onClose={() => setManualOnboardingOpen(false)}
          />
        </WorkspaceShell>
        <AyushAssistantWidget />
        <AuthModal />
        {toastMessage && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-[85] max-w-sm bg-[#0E4D37] text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-[#1E7A57] no-print"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      {blockedBanner}
      {activeView === 'home' ? (
        <LandingPage />
      ) : activeView === 'founder' ? (
        <FounderProfileView />
      ) : (
        <WorkspaceShell>
          {isAcademicProgramView(activeView) && (
            <AcademicProgramDetailView programId={activeView} />
          )}
          {activeView === 'dashboard' && <StudentDashboardView />}
          {activeView === 'profile' && <ProfileSettingsView key={profile?.uid || 'guest'} />}
          {(activeView === 'cbdc' || activeView === 'programs') && <CbdcExplorerView />}
          {activeView === 'notes' && <DigitalNotesView />}
          {activeView === 'mcq' && <McqPracticeView />}
          {activeView === 'pyq' && <PyqBankView />}
          {activeView === 'university-pyqs' && <UniversityPyqView />}
          {activeView === 'third-bhms-surgery-pyqs' && <ThirdBhmsSurgeryPyqSection />}
          {activeView === 'third-bhms-organon-pyqs' && <ThirdBhmsOrganonPyqSection />}
          {activeView === 'final-bhms-pyqs' && <FinalBhmsPyqSection />}
          {activeView === 'aiapget-pyq' && <AiapgetPyqView />}
          {activeView === 'ntet' && <NtetSectionView />}
          {activeView === 'tests' && <TestEngineView />}
          {activeView === 'aiapget' && <AiapgetPrepView />}
          {activeView === 'university-exam' && <UniversityExamPrepView />}
          {activeView === 'practical-viva' && <PracticalVivaView />}
          {activeView === 'clinical-cases' && <ClinicalCaseLearningView />}
          {activeView === 'revision' && <RevisionCentreView />}
          {activeView === 'planner' && <AcademicPlannerView />}
          {activeView === 'doubts' && <DoubtSupportView />}
          {activeView === 'ai-assistant' && <AiStudyAssistantView />}
          {activeView === 'faculty-directory' && <FacultyDirectoryView />}
          {activeView === 'faculty-studio' && <FacultyPortalView />}
          {(activeView === 'about' || activeView === 'contact') && <AboutContactView />}
          {activeView === 'legal' && <LegalPoliciesView />}
        </WorkspaceShell>
      )}
      <AyushAssistantWidget />
      <AuthModal />
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[85] max-w-sm bg-[#0E4D37] text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-[#1E7A5D] no-print"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <AcademyProvider>
          <AcademyRouter />
        </AcademyProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
