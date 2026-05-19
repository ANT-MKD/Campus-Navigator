import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, DollarSign, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { FRAIS_CONFIG, FILIERES, NIVEAUX, ANNEES_ACADEMIQUES } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";

type FraisConfig = typeof FRAIS_CONFIG[0];

const schema = z.object({
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  annee: z.string().min(1, "Année requise"),
  inscription: z.coerce.number().min(0),
  scolariteS1: z.coerce.number().min(0),
  scolariteS2: z.coerce.number().min(0),
  fraisDivers: z.coerce.number().min(0),
});
type FormData = z.infer<typeof schema>;

export default function FraisPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<FraisConfig | null>(null);

  const totalAnnuel = FRAIS_CONFIG.reduce((sum, f) => sum + f.inscription + f.scolariteS1 + f.scolariteS2 + f.fraisDivers, 0);
  const avgScolarite = FRAIS_CONFIG.reduce((sum, f) => sum + f.scolariteS1 + f.scolariteS2, 0) / FRAIS_CONFIG.length;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { filiereId: "", niveauId: "", annee: "2025-2026", inscription: 150000, scolariteS1: 300000, scolariteS2: 300000, fraisDivers: 50000 },
  });

  const openNew = () => { form.reset({ filiereId: "", niveauId: "", annee: "2025-2026", inscription: 150000, scolariteS1: 300000, scolariteS2: 300000, fraisDivers: 50000 }); setEditItem(null); setShowModal(true); };
  const openEdit = (item: FraisConfig) => {
    form.reset({ filiereId: "", niveauId: "", annee: item.annee, inscription: item.inscription, scolariteS1: item.scolariteS1, scolariteS2: item.scolariteS2, fraisDivers: item.fraisDivers });
    setEditItem(item); setShowModal(true);
  };
  const onSubmit = (data: FormData) => { console.log("Frais saved:", data); setShowModal(false); };

  const columns: Column<FraisConfig>[] = [
    { key: "filiere", header: "Filière", sortable: true, render: (r) => <span className="font-semibold text-foreground">{r.filiere}</span> },
    { key: "niveau", header: "Niveau", render: (r) => <span className="text-sm text-foreground">{r.niveau}</span> },
    { key: "annee", header: "Année", render: (r) => <span className="text-xs text-muted-foreground">{r.annee}</span> },
    { key: "inscription", header: "Inscription", sortable: true, render: (r) => <span className="font-medium text-foreground">{formatCFA(r.inscription)}</span> },
    { key: "scolariteS1", header: "Scolarité S1", render: (r) => <span className="font-medium text-foreground">{formatCFA(r.scolariteS1)}</span> },
    { key: "scolariteS2", header: "Scolarité S2", render: (r) => <span className="font-medium text-foreground">{formatCFA(r.scolariteS2)}</span> },
    { key: "fraisDivers", header: "Frais divers", render: (r) => <span className="text-sm text-muted-foreground">{formatCFA(r.fraisDivers)}</span> },
    { key: "total", header: "Total annuel", render: (r) => <span className="font-bold text-primary">{formatCFA(r.inscription + r.scolariteS1 + r.scolariteS2 + r.fraisDivers)}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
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
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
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

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier la grille tarifaire" : "Nouvelle grille tarifaire"} subtitle="Définissez les frais par filière, niveau et année académique" size="lg">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière *</label>
              <select {...form.register("filiereId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner</option>
                {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code} — {f.nom}</option>)}
              </select>
              {form.formState.errors.filiereId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.filiereId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Niveau *</label>
              <select {...form.register("niveauId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner</option>
                {NIVEAUX.map((n) => <option key={n.id} value={n.id}>{n.nom} ({n.alias})</option>)}
              </select>
              {form.formState.errors.niveauId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.niveauId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Année académique *</label>
              <select {...form.register("annee")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                {ANNEES_ACADEMIQUES.map((a) => <option key={a.id} value={a.libelle}>{a.libelle}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Frais d'inscription (FCFA)</label>
              <input {...form.register("inscription")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Scolarité S1 (FCFA)</label>
              <input {...form.register("scolariteS1")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Scolarité S2 (FCFA)</label>
              <input {...form.register("scolariteS2")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Frais divers (FCFA)</label>
              <input {...form.register("fraisDivers")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer la grille"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
