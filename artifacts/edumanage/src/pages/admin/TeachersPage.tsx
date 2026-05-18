import { useLocation } from "wouter";
import { Plus, Eye, Pencil, Users } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { ENSEIGNANTS } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";

type Enseignant = typeof ENSEIGNANTS[0];

const GRADE_COLORS: Record<string, { bg: string; text: string }> = {
  Permanent: { bg: "#ecfdf5", text: "#10b981" },
  Vacataire: { bg: "#fffbeb", text: "#f59e0b" },
  Contractuel: { bg: "#eff6ff", text: "#3b82f6" },
};

export default function TeachersPage() {
  const [, setLocation] = useLocation();
  const permanents = ENSEIGNANTS.filter((e) => e.grade === "Permanent").length;
  const vacataires = ENSEIGNANTS.filter((e) => e.grade === "Vacataire").length;

  const columns: Column<Enseignant>[] = [
    {
      key: "nom",
      header: "Enseignant",
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <UserAvatar name={`${r.prenom} ${r.nom}`} size="sm" />
          <div>
            <div className="font-medium text-foreground text-sm">{r.prenom} {r.nom}</div>
            <div className="text-[10px] text-muted-foreground">{r.specialite}</div>
          </div>
        </div>
      ),
    },
    {
      key: "matricule",
      header: "Matricule",
      render: (r) => (
        <span className="text-xs font-mono font-bold text-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {r.matricule}
        </span>
      ),
    },
    {
      key: "grade",
      header: "Grade",
      render: (r) => {
        const c = GRADE_COLORS[r.grade] ?? { bg: "#f1f5f9", text: "#64748b" };
        return (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: c.bg, color: c.text }}>
            {r.grade}
          </span>
        );
      },
    },
    {
      key: "tauxHoraire",
      header: "Taux/h",
      sortable: true,
      render: (r) => <span className="font-medium text-foreground">{formatCFA(r.tauxHoraire)}</span>,
    },
    {
      key: "modulesAssignes",
      header: "Modules",
      render: (r) => (
        <span className="inline-flex items-center justify-center w-7 h-7 bg-primary/10 text-primary rounded-full text-xs font-bold">
          {r.modulesAssignes}
        </span>
      ),
    },
    {
      key: "heuresMois",
      header: "Heures/mois",
      sortable: true,
      render: (r) => <span className="text-sm text-foreground">{r.heuresMois}h</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); setLocation(`/admin/teachers/${r.id}`); }}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
          >
            <Eye size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
            <Pencil size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Utilisateurs" }, { label: "Enseignants" }]}
        title="Enseignants"
        subtitle={`${ENSEIGNANTS.length} enseignants · ${permanents} permanents · ${vacataires} vacataires`}
        actions={
          <button
            onClick={() => setLocation("/admin/teachers/new")}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus size={15} /> Ajouter un Enseignant
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Users} label="Total Enseignants" value={ENSEIGNANTS.length} accentColor="#4f46e5" />
        <KPICard icon={Users} label="Permanents" value={permanents} accentColor="#10b981" />
        <KPICard icon={Users} label="Vacataires" value={vacataires} accentColor="#f59e0b" />
      </div>
      <DataTable
        columns={columns}
        data={ENSEIGNANTS as unknown as Record<string, unknown>[]}
        searchable
        searchPlaceholder="Rechercher un enseignant..."
        onRowClick={(r) => setLocation(`/admin/teachers/${(r as unknown as Enseignant).id}`)}
      />
    </div>
  );
}
