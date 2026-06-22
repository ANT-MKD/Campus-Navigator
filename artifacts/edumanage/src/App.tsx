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
const DeliberationsPage = lazy(() => import("@/pages/admin/DeliberationsPage"));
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

function Admin({ children }: { children: React.ReactNode }) {
  return (
    <AdminLayout>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </AdminLayout>
  );
}

function AppRouter() {
  return (
    <Switch>
      {/* ===== ADMIN — specific routes (3+ segments) MUST come before base routes ===== */}

      {/* Filières */}
      <Route path="/admin/filieres/new">
        <Admin><FilieresFormPage /></Admin>
      </Route>
      <Route path="/admin/filieres/:id/edit">
        {(p) => <Admin><FilieresFormPage id={p.id} /></Admin>}
      </Route>

      {/* Niveaux */}
      <Route path="/admin/niveaux/new">
        <Admin><NiveauFormPage /></Admin>
      </Route>
      <Route path="/admin/niveaux/:id/edit">
        {(p) => <Admin><NiveauFormPage id={p.id} /></Admin>}
      </Route>

      {/* Semestres */}
      <Route path="/admin/semestres/new">
        <Admin><SemestreFormPage /></Admin>
      </Route>
      <Route path="/admin/semestres/:id/edit">
        {(p) => <Admin><SemestreFormPage id={p.id} /></Admin>}
      </Route>

      {/* Classes */}
      <Route path="/admin/classes/new">
        <Admin><ClasseFormPage /></Admin>
      </Route>
      <Route path="/admin/classes/:id/edit">
        {(p) => <Admin><ClasseFormPage id={p.id} /></Admin>}
      </Route>

      {/* Salles */}
      <Route path="/admin/salles/new">
        <Admin><SalleFormPage /></Admin>
      </Route>
      <Route path="/admin/salles/:id/edit">
        {(p) => <Admin><SalleFormPage id={p.id} /></Admin>}
      </Route>

      {/* UEs */}
      <Route path="/admin/ues/new">
        <Admin><UEFormPage /></Admin>
      </Route>
      <Route path="/admin/ues/:id/edit">
        {(p) => <Admin><UEFormPage id={p.id} /></Admin>}
      </Route>

      {/* ECs */}
      <Route path="/admin/ecs/new">
        <Admin><ECFormPage /></Admin>
      </Route>
      <Route path="/admin/ecs/:id/edit">
        {(p) => <Admin><ECFormPage id={p.id} /></Admin>}
      </Route>

      {/* Étudiants */}
      <Route path="/admin/students/new">
        <Admin><AddStudentPage /></Admin>
      </Route>
      <Route path="/admin/students/:id">
        {(p) => <Admin><StudentDossierPage id={p.id} /></Admin>}
      </Route>

      {/* Enseignants */}
      <Route path="/admin/teachers/new">
        <Admin><TeacherFormPage /></Admin>
      </Route>
      <Route path="/admin/teachers/:id/edit">
        {(p) => <Admin><TeacherFormPage id={p.id} /></Admin>}
      </Route>
      <Route path="/admin/teachers/:id">
        {(p) => <Admin><TeacherDossierPage id={p.id} /></Admin>}
      </Route>

      {/* Finances */}
      <Route path="/admin/frais/new">
        <Admin><FraisFormPage /></Admin>
      </Route>
      <Route path="/admin/frais/:id/edit">
        {(p) => <Admin><FraisFormPage id={p.id} /></Admin>}
      </Route>
      <Route path="/admin/paiements/new">
        <Admin><AddPaiementPage /></Admin>
      </Route>
      <Route path="/admin/vacations/new">
        <Admin><VacationFormPage /></Admin>
      </Route>
      <Route path="/admin/vacations/:id/edit">
        {(p) => <Admin><VacationFormPage id={p.id} /></Admin>}
      </Route>

      {/* ===== ADMIN — base routes (2 segments) ===== */}
      <Route path="/admin/dashboard">
        <Admin><DashboardPage /></Admin>
      </Route>
      <Route path="/admin/filieres">
        <Admin><FilieresPage /></Admin>
      </Route>
      <Route path="/admin/niveaux">
        <Admin><NiveauxPage /></Admin>
      </Route>
      <Route path="/admin/semestres">
        <Admin><SemestresPage /></Admin>
      </Route>
      <Route path="/admin/classes">
        <Admin><ClassesPage /></Admin>
      </Route>
      <Route path="/admin/salles">
        <Admin><SallesPage /></Admin>
      </Route>
      <Route path="/admin/ues">
        <Admin><UEsPage /></Admin>
      </Route>
      <Route path="/admin/ecs">
        <Admin><ECsPage /></Admin>
      </Route>
      <Route path="/admin/schedule">
        <Admin><SchedulePage /></Admin>
      </Route>
      <Route path="/admin/students">
        <Admin><StudentsPage /></Admin>
      </Route>
      <Route path="/admin/teachers">
        <Admin><TeachersPage /></Admin>
      </Route>
      <Route path="/admin/notes">
        <Admin><NotesPage /></Admin>
      </Route>
      <Route path="/admin/moyennes">
        <Admin><MoyennesPage /></Admin>
      </Route>
      <Route path="/admin/deliberations">
        <Admin><DeliberationsPage /></Admin>
      </Route>
      <Route path="/admin/releves">
        <Admin><RelevesPage /></Admin>
      </Route>
      <Route path="/admin/frais">
        <Admin><FraisPage /></Admin>
      </Route>
      <Route path="/admin/paiements">
        <Admin><PaiementsPage /></Admin>
      </Route>
      <Route path="/admin/vacations">
        <Admin><VacationsPage /></Admin>
      </Route>
      <Route path="/admin/transactions">
        <Admin><TransactionsPage /></Admin>
      </Route>
      <Route path="/admin/settings">
        <Admin><SettingsPage /></Admin>
      </Route>

      {/* /admin root → redirect to dashboard */}
      <Route path="/admin">
        <Redirect to="/admin/dashboard" />
      </Route>

      {/* ===== NON-ADMIN ROUTES ===== */}
      <Route path="/login">
        <Suspense fallback={<PageLoader />}><LoginPage /></Suspense>
      </Route>
      <Route path="/teacher/dashboard">
        <Suspense fallback={<PageLoader />}>
          <StubPage title="Portail Enseignant" subtitle="Le portail enseignant est en cours de développement. Il sera disponible prochainement." />
        </Suspense>
      </Route>
      <Route path="/student/dashboard">
        <Suspense fallback={<PageLoader />}>
          <StubPage title="Portail Étudiant" subtitle="Le portail étudiant est en cours de développement. Il sera disponible prochainement." />
        </Suspense>
      </Route>
      <Route path="/">
        <Suspense fallback={<PageLoader />}><LandingPage /></Suspense>
      </Route>

      {/* Catch-all */}
      <Route>
        <Redirect to="/admin/dashboard" />
      </Route>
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
