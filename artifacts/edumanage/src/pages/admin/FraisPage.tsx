import { useLocation } from "wouter";
import { Plus, Pencil, Trash2, DollarSign } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { FRAIS_CONFIG } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";

type FraisConfig = typeof FRAIS_CONFIG[0];

export default function FraisPage() {
  const [, setLocation] = useLocation();
  const totalAnnuel = FRAIS_CONFIG.reduce((sum, f) => sum + f.inscription + f.scolariteS1 + f.scolariteS2 + f.fraisDivers, 0);
  const avgScolarite = FRAIS_CONFIG.reduce((sum, f) => sum + f.scolariteS1 + f.scolariteS2, 0) / FRAIS_CONFIG.length;

  const columns: Column<FraisConfig>[] = [
    { key: "filiere", header: "Filière", sortable: true, render: (r) => <span className="font-semibold text-foreground">{r.filiere}</span> },
    { key: "niveau", header: "Niveau", render: (r) => <span className="text-sm text-foreground">{r.niveau}</span> },
    { key: "annee", header: "Année", render: (r) => <span className="text-xs text-muted-foreground">{r.annee}</span> },
    {
      key: "inscription",
      header: "Inscription",
      sortable: true,
      render: (r) => <span className="font-medium text-foreground">{formatCFA(r.inscription)}</span>,
    },
    {
      key: "scolariteS1",
      header: "Scolarité S1",
      render: (r) => <span className="font-medium text-foreground">{formatCFA(r.scolariteS1)}</span>,
    },
    {
      key: "scolariteS2",
      header: "Scolarité S2",
      render: (r) => <span className="font-medium text-foreground">{formatCFA(r.scolariteS2)}</span>,
    },
    {
      key: "fraisDivers",
      header: "Frais divers",
      render: (r) => <span className="text-sm text-muted-foreground">{formatCFA(r.fraisDivers)}</span>,
    },
    {
      key: "total",
      header: "Total annuel",
      render: (r) => (
        <span className="font-bold text-primary">{formatCFA(r.inscription + r.scolariteS1 + r.scolariteS2 + r.fraisDivers)}</span>
      ),
    },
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
        breadcrumb={[{ label: "Admin" }, { label: "Finances" }, { label: "Config. Frais Scolarité" }]}
        title="Configuration des Frais"
        subtitle={`${FRAIS_CONFIG.length} grilles tarifaires configurées`}
        actions={
          <button onClick={() => setLocation("/admin/frais/new")} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvelle Grille
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={DollarSign} label="Grilles tarifaires" value={FRAIS_CONFIG.length} accentColor="#4f46e5" />
        <KPICard icon={DollarSign} label="Scolarité moyenne" value={formatCFA(avgScolarite)} accentColor="#10b981" />
        <KPICard icon={DollarSign} label="Volume total annuel" value={formatCFA(totalAnnuel)} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={FRAIS_CONFIG as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher..." />
    </div>
  );
}
