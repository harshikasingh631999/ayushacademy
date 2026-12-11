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
import { AdminConsoleView, FacultyStudioView } from './components/FacultyAdminStudioViews';
import {
  AboutContactView,
  FacultyDirectoryView,
  LegalPoliciesView,
} from './components/InstitutionalViews';
import { FounderProfileView } from './components/FounderSection';
import { AyushAssistantWidget } from './components/AyushAssistantWidget';
import { applyRouteSeoMetadata } from './lib/seoMeta';

function AcademyRouter() {
  const {
    activeView,
    curriculumRoute,
    firebaseUser,
    profile,
    manualOnboardingOpen,
    setManualOnboardingOpen,
  } = useAcademy();

  useEffect(() => {
    applyRouteSeoMetadata(activeView, curriculumRoute);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeView, curriculumRoute]);

  const needsFirstTimeOnboarding = Boolean(firebaseUser && profile && !profile.onboardingCompleted);
  const showOnboardingWizard = needsFirstTimeOnboarding || manualOnboardingOpen;

  if (showOnboardingWizard && firebaseUser && profile) {
    return (
      <>
        <WorkspaceShell onboardingMode>
          <StudentOnboardingWizard
            key={profile.uid}
            canDismiss={!needsFirstTimeOnboarding}
            onClose={() => setManualOnboardingOpen(false)}
          />
        </WorkspaceShell>
        <AyushAssistantWidget />
      </>
    );
  }

  return (
    <>
      {activeView === 'home' ? (
        <LandingPage />
      ) : activeView === 'founder' ? (
        <FounderProfileView />
      ) : (
        <WorkspaceShell>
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
          {activeView === 'faculty-studio' && <FacultyStudioView />}
          {activeView === 'admin' && <AdminConsoleView />}
          {(activeView === 'about' || activeView === 'contact') && <AboutContactView />}
          {activeView === 'legal' && <LegalPoliciesView />}
        </WorkspaceShell>
      )}
      <AyushAssistantWidget />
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
