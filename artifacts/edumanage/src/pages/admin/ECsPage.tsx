import { useLocation } from "wouter";
import { Plus, Pencil, Trash2, FileText } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { ECS } from "@/data/mockData";

type EC = typeof ECS[0];

export default function ECsPage() {
  const [, setLocation] = useLocation();
  const totalVolCm = ECS.reduce((sum, e) => sum + e.volCm, 0);
  const totalVolTd = ECS.reduce((sum, e) => sum + e.volTd, 0);

  const columns: Column<EC>[] = [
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
    { key: "ue", header: "UE Parente", render: (r) => <span className="text-xs text-muted-foreground font-mono">{r.ue}</span> },
    {
      key: "coeff",
      header: "Coeff.",
      sortable: true,
      render: (r) => <span className="font-bold text-foreground">{r.coeff}</span>,
    },
    { key: "credits", header: "Crédits", render: (r) => <span className="font-medium">{r.credits}</span> },
    {
      key: "volCm",
      header: "Vol. CM",
      render: (r) => <span className="text-sm text-muted-foreground">{r.volCm}h</span>,
    },
    {
      key: "volTd",
      header: "Vol. TD",
      render: (r) => <span className="text-sm text-muted-foreground">{r.volTd}h</span>,
    },
    {
      key: "responsable",
      header: "Responsable",
      render: (r) => (
        <div className="flex items-center gap-2">
          <UserAvatar name={r.responsable} size="xs" />
          <span className="text-sm text-foreground">{r.responsable}</span>
        </div>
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
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Éléments Constitutifs" }]}
        title="Éléments Constitutifs (EC)"
        subtitle={`${ECS.length} EC · ${totalVolCm}h CM · ${totalVolTd}h TD au total`}
        actions={
          <button onClick={() => setLocation("/admin/ecs/new")} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvel EC
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={FileText} label="Total EC" value={ECS.length} accentColor="#4f46e5" />
        <KPICard icon={FileText} label="Volume CM total" value={`${totalVolCm}h`} accentColor="#10b981" />
        <KPICard icon={FileText} label="Volume TD total" value={`${totalVolTd}h`} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={ECS as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher un EC..." />
    </div>
  );
}
