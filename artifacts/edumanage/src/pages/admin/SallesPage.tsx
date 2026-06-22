import { useLocation } from "wouter";
import { Plus, Pencil, Trash2, Building2, Wifi, Monitor, Wind } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { SALLES } from "@/data/mockData";

type Salle = typeof SALLES[0];

const EQUIP_ICONS: Record<string, React.ElementType> = { Wifi, Projecteur: Monitor, Climatisation: Wind, Ordinateurs: Monitor };

export default function SallesPage() {
  const [, setLocation] = useLocation();
  const totalCapacite = SALLES.reduce((sum, s) => sum + s.capacite, 0);
  const actives = SALLES.filter((s) => s.statut === "actif").length;

  const columns: Column<Salle>[] = [
    { key: "nom", header: "Salle", sortable: true, render: (r) => <span className="font-semibold text-foreground">{r.nom}</span> },
    { key: "type", header: "Type", render: (r) => <span className="text-xs font-medium px-2.5 py-1 bg-muted rounded-lg text-foreground">{r.type}</span> },
    { key: "capacite", header: "Capacité", sortable: true, render: (r) => <span className="font-bold text-foreground">{r.capacite} <span className="text-xs font-normal text-muted-foreground">places</span></span> },
    { key: "batiment", header: "Bâtiment", render: (r) => <span className="text-sm text-muted-foreground">{r.batiment}</span> },
    {
      key: "equipements",
      header: "Équipements",
      render: (r) => (
        <div className="flex flex-wrap gap-1">
          {r.equipements.slice(0, 3).map((eq) => {
            const Icon = EQUIP_ICONS[eq] || Building2;
            return <span key={eq} className="flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded"><Icon size={9} /> {eq}</span>;
          })}
          {r.equipements.length > 3 && <span className="text-[10px] text-muted-foreground">+{r.equipements.length - 3}</span>}
        </div>
      ),
    },
    { key: "statut", header: "Statut", render: (r) => <StatusBadge status={r.statut} /> },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); setLocation(`/admin/salles/${r.id}/edit`); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-muted-foreground hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Salles" }]}
        title="Salles & Espaces"
        subtitle={`${SALLES.length} salles — ${totalCapacite} places au total`}
        actions={
          <button onClick={() => setLocation("/admin/salles/new")} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvelle Salle
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Building2} label="Total Salles" value={SALLES.length} accentColor="#4f46e5" />
        <KPICard icon={Building2} label="Disponibles" value={actives} accentColor="#10b981" />
        <KPICard icon={Building2} label="Capacité totale" value={`${totalCapacite}`} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={SALLES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher une salle..." />
    </div>
  );
}
