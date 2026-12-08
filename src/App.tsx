import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingPage } from './components/LandingPage';
import { WorkspaceShell } from './components/WorkspaceShell';
import { StudentDashboardView } from './components/StudentDashboardView';
import { BhmsProgramsView } from './components/BhmsProgramsView';
import { CbdcExplorerView } from './components/CbdcExplorerView';
import { DigitalNotesView } from './components/DigitalNotesView';
import { McqPracticeView } from './components/McqPracticeView';
import { PyqBankView } from './components/PyqBankView';
import { TestEngineView } from './components/TestEngineView';
import { AiapgetPrepView } from './components/AiapgetPrepView';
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

function AcademyRouter() {
  const { activeView } = useAcademy();

  if (activeView === 'home') {
    return <LandingPage />;
  }

  return (
    <WorkspaceShell>
      {activeView === 'dashboard' && <StudentDashboardView />}
      {activeView === 'programs' && <BhmsProgramsView />}
      {activeView === 'cbdc' && <CbdcExplorerView />}
      {activeView === 'notes' && <DigitalNotesView />}
      {activeView === 'mcq' && <McqPracticeView />}
      {activeView === 'pyq' && <PyqBankView />}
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
