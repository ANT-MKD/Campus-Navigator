import { Suspense, lazy } from "react";
import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminLayout } from "@/components/layout/AdminLayout";

const queryClient = new QueryClient();

// Lazy load pages
const LandingPage = lazy(() => import("@/pages/LandingPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const StubPage = lazy(() => import("@/pages/StubPage"));

// Admin pages
const DashboardPage = lazy(() => import("@/pages/admin/DashboardPage"));
const FilieresPage = lazy(() => import("@/pages/admin/FilieresPage"));
const FilieresFormPage = lazy(() => import("@/pages/admin/FilieresFormPage"));
const NiveauxPage = lazy(() => import("@/pages/admin/NiveauxPage"));
const SemestresPage = lazy(() => import("@/pages/admin/SemestresPage"));
const ClassesPage = lazy(() => import("@/pages/admin/ClassesPage"));
const SallesPage = lazy(() => import("@/pages/admin/SallesPage"));
const UEsPage = lazy(() => import("@/pages/admin/UEsPage"));
const ECsPage = lazy(() => import("@/pages/admin/ECsPage"));
const SchedulePage = lazy(() => import("@/pages/admin/SchedulePage"));
const StudentsPage = lazy(() => import("@/pages/admin/StudentsPage"));
const StudentDossierPage = lazy(() => import("@/pages/admin/StudentDossierPage"));
const AddStudentPage = lazy(() => import("@/pages/admin/AddStudentPage"));
const TeachersPage = lazy(() => import("@/pages/admin/TeachersPage"));
const TeacherDossierPage = lazy(() => import("@/pages/admin/TeacherDossierPage"));
const NotesPage = lazy(() => import("@/pages/admin/NotesPage"));
const MoyennesPage = lazy(() => import("@/pages/admin/MoyennesPage"));
const RelevesPage = lazy(() => import("@/pages/admin/RelevesPage"));
const FraisPage = lazy(() => import("@/pages/admin/FraisPage"));
const PaiementsPage = lazy(() => import("@/pages/admin/PaiementsPage"));
const AddPaiementPage = lazy(() => import("@/pages/admin/AddPaiementPage"));
const VacationsPage = lazy(() => import("@/pages/admin/VacationsPage"));
const TransactionsPage = lazy(() => import("@/pages/admin/TransactionsPage"));
const SettingsPage = lazy(() => import("@/pages/admin/SettingsPage"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );
}

function AdminRoutes() {
  return (
    <AdminLayout>
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/admin" component={() => <Redirect to="/admin/dashboard" />} />
          <Route path="/admin/dashboard" component={DashboardPage} />
          <Route path="/admin/filieres" component={FilieresPage} />
          <Route path="/admin/filieres/new" component={() => <FilieresFormPage />} />
          <Route path="/admin/filieres/:id/edit">
            {(params) => <FilieresFormPage id={params.id} />}
          </Route>
          <Route path="/admin/niveaux" component={NiveauxPage} />
          <Route path="/admin/niveaux/new" component={() => <NiveauxPage />} />
          <Route path="/admin/semestres" component={SemestresPage} />
          <Route path="/admin/semestres/new" component={() => <SemestresPage />} />
          <Route path="/admin/classes" component={ClassesPage} />
          <Route path="/admin/classes/new" component={() => <ClassesPage />} />
          <Route path="/admin/salles" component={SallesPage} />
          <Route path="/admin/salles/new" component={() => <SallesPage />} />
          <Route path="/admin/ues" component={UEsPage} />
          <Route path="/admin/ues/new" component={() => <UEsPage />} />
          <Route path="/admin/ecs" component={ECsPage} />
          <Route path="/admin/ecs/new" component={() => <ECsPage />} />
          <Route path="/admin/schedule" component={SchedulePage} />
          <Route path="/admin/schedule/new" component={() => <SchedulePage />} />
          <Route path="/admin/students" component={StudentsPage} />
          <Route path="/admin/students/new" component={AddStudentPage} />
          <Route path="/admin/students/:id">
            {(params) => <StudentDossierPage id={params.id} />}
          </Route>
          <Route path="/admin/teachers" component={TeachersPage} />
          <Route path="/admin/teachers/new" component={() => <TeachersPage />} />
          <Route path="/admin/teachers/:id">
            {(params) => <TeacherDossierPage id={params.id} />}
          </Route>
          <Route path="/admin/notes" component={NotesPage} />
          <Route path="/admin/moyennes" component={MoyennesPage} />
          <Route path="/admin/releves" component={RelevesPage} />
          <Route path="/admin/frais" component={FraisPage} />
          <Route path="/admin/frais/new" component={() => <FraisPage />} />
          <Route path="/admin/paiements" component={PaiementsPage} />
          <Route path="/admin/paiements/new" component={AddPaiementPage} />
          <Route path="/admin/vacations" component={VacationsPage} />
          <Route path="/admin/vacations/new" component={() => <VacationsPage />} />
          <Route path="/admin/transactions" component={TransactionsPage} />
          <Route path="/admin/transactions/new" component={() => <TransactionsPage />} />
          <Route path="/admin/settings" component={SettingsPage} />
          <Route component={() => <Redirect to="/admin/dashboard" />} />
        </Switch>
      </Suspense>
    </AdminLayout>
  );
}

function AppRouter() {
  return (
    <Switch>
      {/* Specific routes first — wouter does prefix matching so "/" must be last */}
      <Route path="/admin/:rest*" component={AdminRoutes} />
      <Route path="/login" component={() => (
        <Suspense fallback={<PageLoader />}><LoginPage /></Suspense>
      )} />
      <Route path="/teacher/dashboard" component={() => (
        <Suspense fallback={<PageLoader />}>
          <StubPage title="Portail Enseignant" subtitle="Le portail enseignant est en cours de développement. Il sera disponible prochainement." />
        </Suspense>
      )} />
      <Route path="/student/dashboard" component={() => (
        <Suspense fallback={<PageLoader />}>
          <StubPage title="Portail Étudiant" subtitle="Le portail étudiant est en cours de développement. Il sera disponible prochainement." />
        </Suspense>
      )} />
      {/* "/" must be last — it prefix-matches everything */}
      <Route path="/" component={() => (
        <Suspense fallback={<PageLoader />}><LandingPage /></Suspense>
      )} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <AppRouter />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
