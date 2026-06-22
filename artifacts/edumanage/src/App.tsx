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

// Académiques - listes
const FilieresPage = lazy(() => import("@/pages/admin/FilieresPage"));
const NiveauxPage = lazy(() => import("@/pages/admin/NiveauxPage"));
const SemestresPage = lazy(() => import("@/pages/admin/SemestresPage"));
const ClassesPage = lazy(() => import("@/pages/admin/ClassesPage"));
const SallesPage = lazy(() => import("@/pages/admin/SallesPage"));
const UEsPage = lazy(() => import("@/pages/admin/UEsPage"));
const ECsPage = lazy(() => import("@/pages/admin/ECsPage"));

// Académiques - formulaires dédiés
const FilieresFormPage = lazy(() => import("@/pages/admin/FilieresFormPage"));
const NiveauFormPage = lazy(() => import("@/pages/admin/NiveauFormPage"));
const SemestreFormPage = lazy(() => import("@/pages/admin/SemestreFormPage"));
const ClasseFormPage = lazy(() => import("@/pages/admin/ClasseFormPage"));
const SalleFormPage = lazy(() => import("@/pages/admin/SalleFormPage"));
const UEFormPage = lazy(() => import("@/pages/admin/UEFormPage"));
const ECFormPage = lazy(() => import("@/pages/admin/ECFormPage"));

// Planning
const SchedulePage = lazy(() => import("@/pages/admin/SchedulePage"));

// Étudiants
const StudentsPage = lazy(() => import("@/pages/admin/StudentsPage"));
const StudentDossierPage = lazy(() => import("@/pages/admin/StudentDossierPage"));
const AddStudentPage = lazy(() => import("@/pages/admin/AddStudentPage"));

// Enseignants
const TeachersPage = lazy(() => import("@/pages/admin/TeachersPage"));
const TeacherDossierPage = lazy(() => import("@/pages/admin/TeacherDossierPage"));
const TeacherFormPage = lazy(() => import("@/pages/admin/TeacherFormPage"));

// Évaluations
const NotesPage = lazy(() => import("@/pages/admin/NotesPage"));
const MoyennesPage = lazy(() => import("@/pages/admin/MoyennesPage"));
const RelevesPage = lazy(() => import("@/pages/admin/RelevesPage"));

// Finances
const FraisPage = lazy(() => import("@/pages/admin/FraisPage"));
const FraisFormPage = lazy(() => import("@/pages/admin/FraisFormPage"));
const PaiementsPage = lazy(() => import("@/pages/admin/PaiementsPage"));
const AddPaiementPage = lazy(() => import("@/pages/admin/AddPaiementPage"));
const VacationsPage = lazy(() => import("@/pages/admin/VacationsPage"));
const VacationFormPage = lazy(() => import("@/pages/admin/VacationFormPage"));
const TransactionsPage = lazy(() => import("@/pages/admin/TransactionsPage"));

// Paramètres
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
          {/* === SPECIFIC ROUTES FIRST (wouter prefix-matches) === */}

          {/* Filières */}
          <Route path="/admin/filieres/new" component={() => <FilieresFormPage />} />
          <Route path="/admin/filieres/:id/edit">{(p) => <FilieresFormPage id={p.id} />}</Route>

          {/* Niveaux */}
          <Route path="/admin/niveaux/new" component={() => <NiveauFormPage />} />
          <Route path="/admin/niveaux/:id/edit">{(p) => <NiveauFormPage id={p.id} />}</Route>

          {/* Semestres */}
          <Route path="/admin/semestres/new" component={() => <SemestreFormPage />} />
          <Route path="/admin/semestres/:id/edit">{(p) => <SemestreFormPage id={p.id} />}</Route>

          {/* Classes */}
          <Route path="/admin/classes/new" component={() => <ClasseFormPage />} />
          <Route path="/admin/classes/:id/edit">{(p) => <ClasseFormPage id={p.id} />}</Route>

          {/* Salles */}
          <Route path="/admin/salles/new" component={() => <SalleFormPage />} />
          <Route path="/admin/salles/:id/edit">{(p) => <SalleFormPage id={p.id} />}</Route>

          {/* UEs */}
          <Route path="/admin/ues/new" component={() => <UEFormPage />} />
          <Route path="/admin/ues/:id/edit">{(p) => <UEFormPage id={p.id} />}</Route>

          {/* ECs */}
          <Route path="/admin/ecs/new" component={() => <ECFormPage />} />
          <Route path="/admin/ecs/:id/edit">{(p) => <ECFormPage id={p.id} />}</Route>

          {/* Étudiants */}
          <Route path="/admin/students/new" component={AddStudentPage} />
          <Route path="/admin/students/:id">{(p) => <StudentDossierPage id={p.id} />}</Route>

          {/* Enseignants */}
          <Route path="/admin/teachers/new" component={() => <TeacherFormPage />} />
          <Route path="/admin/teachers/:id/edit">{(p) => <TeacherFormPage id={p.id} />}</Route>
          <Route path="/admin/teachers/:id">{(p) => <TeacherDossierPage id={p.id} />}</Route>

          {/* Finances */}
          <Route path="/admin/frais/new" component={() => <FraisFormPage />} />
          <Route path="/admin/frais/:id/edit">{(p) => <FraisFormPage id={p.id} />}</Route>
          <Route path="/admin/paiements/new" component={AddPaiementPage} />
          <Route path="/admin/vacations/new" component={() => <VacationFormPage />} />
          <Route path="/admin/vacations/:id/edit">{(p) => <VacationFormPage id={p.id} />}</Route>

          {/* === BASE ROUTES (after all specific sub-routes) === */}
          <Route path="/admin/dashboard" component={DashboardPage} />
          <Route path="/admin/filieres" component={FilieresPage} />
          <Route path="/admin/niveaux" component={NiveauxPage} />
          <Route path="/admin/semestres" component={SemestresPage} />
          <Route path="/admin/classes" component={ClassesPage} />
          <Route path="/admin/salles" component={SallesPage} />
          <Route path="/admin/ues" component={UEsPage} />
          <Route path="/admin/ecs" component={ECsPage} />
          <Route path="/admin/schedule" component={SchedulePage} />
          <Route path="/admin/students" component={StudentsPage} />
          <Route path="/admin/teachers" component={TeachersPage} />
          <Route path="/admin/notes" component={NotesPage} />
          <Route path="/admin/moyennes" component={MoyennesPage} />
          <Route path="/admin/releves" component={RelevesPage} />
          <Route path="/admin/frais" component={FraisPage} />
          <Route path="/admin/paiements" component={PaiementsPage} />
          <Route path="/admin/vacations" component={VacationsPage} />
          <Route path="/admin/transactions" component={TransactionsPage} />
          <Route path="/admin/settings" component={SettingsPage} />
          {/* /admin redirect must be last */}
          <Route path="/admin" component={() => <Redirect to="/admin/dashboard" />} />
          <Route component={() => <Redirect to="/admin/dashboard" />} />
        </Switch>
      </Suspense>
    </AdminLayout>
  );
}

function AppRouter() {
  return (
    <Switch>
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
