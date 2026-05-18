import { useLocation } from "wouter";
import { Plus, Eye, Pencil, MoreVertical, Download, Users, AlertTriangle, UserX } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { ETUDIANTS, FILIERES } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";

type Etudiant = typeof ETUDIANTS[0];

export default function StudentsPage() {
  const [, setLocation] = useLocation();
  const impayés = ETUDIANTS.filter((e) => e.soldeDu > 0).length;
  const suspendus = ETUDIANTS.filter((e) => e.statut === "suspendu").length;

  const columns: Column<Etudiant>[] = [
    {
      key: "nom",
      header: "Étudiant",
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <UserAvatar name={`${r.prenom} ${r.nom}`} size="sm" />
          <div>
            <div className="font-medium text-foreground text-sm">{r.prenom} {r.nom}</div>
            <div className="text-[10px] text-muted-foreground">{r.email}</div>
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
    { key: "classe", header: "Classe", render: (r) => <span className="text-xs font-semibold px-2 py-0.5 bg-muted rounded-lg">{r.classe}</span> },
    { key: "filiere", header: "Filière", render: (r) => <span className="text-xs text-muted-foreground">{r.filiere}</span> },
    { key: "statut", header: "Statut", render: (r) => <StatusBadge status={r.statut} /> },
    {
      key: "soldeDu",
      header: "Solde dû",
      sortable: true,
      render: (r) => (
        <span className={`text-sm font-semibold ${r.soldeDu > 0 ? "text-red-500" : "text-emerald-600"}`}>
          {r.soldeDu > 0 ? formatCFA(r.soldeDu) : "—"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); setLocation(`/admin/students/${r.id}`); }}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
            title="Voir dossier"
          >
            <Eye size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors" title="Modifier">
            <Pencil size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
            <MoreVertical size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Utilisateurs" }, { label: "Étudiants" }]}
        title="Étudiants"
        subtitle={`${ETUDIANTS.length} étudiants inscrits en 2025-2026`}
        actions={
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-xl text-xs hover:bg-muted transition-colors text-muted-foreground">
              <Download size={13} /> CSV
            </button>
            <button
              onClick={() => setLocation("/admin/students/new")}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
              data-testid="btn-new-student"
            >
              <Plus size={15} /> Inscrire Étudiant
            </button>
          </div>
        }
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard icon={Users} label="Total inscrits" value={ETUDIANTS.length} accentColor="#4f46e5" />
        <KPICard icon={Users} label="Nouveaux ce mois" value="12" trend="+4 vs mois préc." trendDirection="up" accentColor="#10b981" />
        <KPICard icon={AlertTriangle} label="Avec impayés" value={impayés} accentColor="#ef4444" />
        <KPICard icon={UserX} label="Suspendus" value={suspendus} accentColor="#64748b" />
      </div>
      <DataTable
        columns={columns}
        data={ETUDIANTS as unknown as Record<string, unknown>[]}
        searchable
        searchPlaceholder="Rechercher par nom ou matricule..."
        onRowClick={(r) => setLocation(`/admin/students/${(r as unknown as Etudiant).id}`)}
        headerActions={
          <select className="px-3 py-2 text-xs border border-border rounded-xl bg-background focus:outline-none">
            <option value="">Toutes les filières</option>
            {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code}</option>)}
          </select>
        }
      />
    </div>
  );
}
