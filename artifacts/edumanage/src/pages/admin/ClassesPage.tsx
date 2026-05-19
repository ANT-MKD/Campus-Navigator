import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, Users, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { FormModal } from "@/components/admin/FormModal";
import { CLASSES, FILIERES, NIVEAUX, ANNEES_ACADEMIQUES } from "@/data/mockData";

type Classe = typeof CLASSES[0];

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  max: z.coerce.number().min(1, "Capacité requise"),
  annee: z.string().min(1, "Année requise"),
});
type FormData = z.infer<typeof schema>;

export default function ClassesPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Classe | null>(null);

  const totalInscrits = CLASSES.reduce((sum, c) => sum + c.inscrits, 0);
  const avgFill = Math.round(CLASSES.reduce((sum, c) => sum + (c.inscrits / c.max) * 100, 0) / CLASSES.length);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", filiereId: "", niveauId: "", max: 35, annee: "2025-2026" },
  });

  const openNew = () => { form.reset({ nom: "", filiereId: "", niveauId: "", max: 35, annee: "2025-2026" }); setEditItem(null); setShowModal(true); };
  const openEdit = (item: Classe) => {
    form.reset({ nom: item.nom, filiereId: item.filiereId, niveauId: "", max: item.max, annee: item.annee });
    setEditItem(item); setShowModal(true);
  };

  const onSubmit = (data: FormData) => { console.log("Classe saved:", data); setShowModal(false); };

  const columns: Column<Classe>[] = [
    { key: "nom", header: "Classe", sortable: true, render: (r) => <span className="font-semibold text-foreground font-mono text-sm" style={{ fontFamily: "JetBrains Mono, monospace" }}>{r.nom}</span> },
    { key: "filiere", header: "Filière", render: (r) => <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-foreground rounded-lg">{r.filiere}</span> },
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
          <button onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-muted-foreground hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Classes" }]}
        title="Classes"
        subtitle={`${CLASSES.length} classes · ${totalInscrits} étudiants inscrits · ${avgFill}% remplissage moyen`}
        actions={
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvelle Classe
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Users} label="Total Classes" value={CLASSES.length} accentColor="#4f46e5" />
        <KPICard icon={Users} label="Étudiants inscrits" value={totalInscrits} accentColor="#10b981" />
        <KPICard icon={Users} label="Remplissage moyen" value={`${avgFill}%`} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={CLASSES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher une classe..." />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier la classe" : "Nouvelle classe"} subtitle="Configurez la classe et sa capacité">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom de la classe *</label>
              <input {...form.register("nom")} placeholder="ex: L1-INFO-A" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase font-mono" />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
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
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Capacité max *</label>
              <input {...form.register("max")} type="number" min={1} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.max && <p className="text-xs text-red-500 mt-1">{form.formState.errors.max.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Année académique *</label>
              <select {...form.register("annee")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                {ANNEES_ACADEMIQUES.map((a) => <option key={a.id} value={a.libelle}>{a.libelle}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer la classe"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
