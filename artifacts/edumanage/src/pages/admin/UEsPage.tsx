import { useLocation } from "wouter";
import { Plus, Pencil, Trash2, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UES } from "@/data/mockData";

type UE = typeof UES[0];

export default function UEsPage() {
  const [, setLocation] = useLocation();
  const totalCredits = UES.reduce((sum, u) => sum + u.credits, 0);

  const columns: Column<UE>[] = [
    {
      key: "code",
      header: "Code",
      render: (r) => (
        <span className="font-mono text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-lg" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {r.code}
        </span>
      ),
    },
    { key: "libelle", header: "Libellé", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.libelle}</span> },
    {
      key: "credits",
      header: "Crédits ECTS",
      sortable: true,
      render: (r) => (
        <span className="font-bold text-foreground">{r.credits} <span className="text-xs font-normal text-muted-foreground">ECTS</span></span>
      ),
    },
    { key: "filiere", header: "Filière", render: (r) => <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-foreground rounded-lg">{r.filiere}</span> },
    { key: "niveau", header: "Niveau", render: (r) => <span className="text-sm text-foreground">{r.niveau}</span> },
    { key: "semestre", header: "Semestre", render: (r) => <span className="text-sm text-muted-foreground">{r.semestre}</span> },
    {
      key: "type",
      header: "Type",
      render: (r) => (
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${r.type === "Fondamentale" ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300" : "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300"}`}>
          {r.type}
        </span>
      ),
    },
    { key: "nbEc", header: "Nb EC", render: (r) => <span className="font-medium text-center">{r.nbEc}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-muted-foreground hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Unités d'Enseignement" }]}
        title="Unités d'Enseignement (UE)"
        subtitle={`${UES.length} UE configurées · ${totalCredits} crédits ECTS au total`}
        actions={
          <button onClick={() => setLocation("/admin/ues/new")} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvelle UE
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={BookOpen} label="Total UE" value={UES.length} accentColor="#4f46e5" />
        <KPICard icon={BookOpen} label="Crédits ECTS total" value={totalCredits} accentColor="#10b981" />
        <KPICard icon={BookOpen} label="Filières concernées" value={[...new Set(UES.map((u) => u.filiere))].length} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={UES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher une UE..." />
    </div>
  );
}
