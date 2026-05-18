import { useLocation } from "wouter";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { CLASSES } from "@/data/mockData";
import { cn } from "@/lib/utils";

type Classe = typeof CLASSES[0];

export default function ClassesPage() {
  const [, setLocation] = useLocation();
  const totalInscrits = CLASSES.reduce((sum, c) => sum + c.inscrits, 0);
  const avgFill = Math.round(CLASSES.reduce((sum, c) => sum + (c.inscrits / c.max) * 100, 0) / CLASSES.length);

  const columns: Column<Classe>[] = [
    {
      key: "nom",
      header: "Classe",
      sortable: true,
      render: (r) => <span className="font-semibold text-foreground font-mono text-sm" style={{ fontFamily: "JetBrains Mono, monospace" }}>{r.nom}</span>,
    },
    {
      key: "filiere",
      header: "Filière",
      render: (r) => <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-foreground rounded-lg">{r.filiere}</span>,
    },
    { key: "niveau", header: "Niveau", render: (r) => <span className="text-sm text-foreground">{r.niveau}</span> },
    {
      key: "inscrits",
      header: "Effectif",
      sortable: true,
      render: (r) => {
        const pct = (r.inscrits / r.max) * 100;
        const color = pct >= 90 ? "#ef4444" : pct >= 70 ? "#f59e0b" : "#10b981";
        return (
          <div className="flex flex-col gap-1 min-w-24">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{r.inscrits}/{r.max}</span>
              <span style={{ color }} className="text-[10px] font-medium">{Math.round(pct)}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
            </div>
          </div>
        );
      },
    },
    {
      key: "delegue",
      header: "Délégué",
      render: (r) => (
        <div className="flex items-center gap-2">
          <UserAvatar name={r.delegue} size="xs" />
          <span className="text-sm text-foreground">{r.delegue}</span>
        </div>
      ),
    },
    { key: "annee", header: "Année", render: (r) => <span className="text-xs text-muted-foreground">{r.annee}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
            <Pencil size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-muted-foreground hover:text-red-500 transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Classes" }]}
        title="Classes"
        subtitle={`${CLASSES.length} classes · ${totalInscrits} étudiants inscrits`}
        actions={
          <button onClick={() => setLocation("/admin/classes/new")} className={cn("flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors")}>
            <Plus size={15} /> Nouvelle Classe
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Users} label="Total Classes" value={CLASSES.length} accentColor="#4f46e5" />
        <KPICard icon={Users} label="Étudiants inscrits" value={totalInscrits} accentColor="#10b981" />
        <KPICard icon={Users} label="Taux de remplissage" value={`${avgFill}%`} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={CLASSES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher une classe..." />
    </div>
  );
}
