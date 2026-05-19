import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, Calendar, Lock, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { FormModal } from "@/components/admin/FormModal";
import { SEMESTRES, NIVEAUX, FILIERES } from "@/data/mockData";

type Semestre = typeof SEMESTRES[0];

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  alias: z.string().min(1, "Alias requis"),
  niveauId: z.string().min(1, "Niveau requis"),
  periode: z.string().min(3, "Période requise"),
  statut: z.enum(["actif", "futur", "clos"]),
});
type FormData = z.infer<typeof schema>;

export default function SemestresPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Semestre | null>(null);

  const actifs = SEMESTRES.filter((s) => s.statut === "actif").length;
  const clos = SEMESTRES.filter((s) => s.statut === "clos").length;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", alias: "", niveauId: "", periode: "", statut: "futur" },
  });

  const openNew = () => { form.reset({ nom: "", alias: "", niveauId: "", periode: "", statut: "futur" }); setEditItem(null); setShowModal(true); };
  const openEdit = (item: Semestre) => {
    form.reset({ nom: item.nom, alias: item.alias, niveauId: item.niveauId, periode: item.periode, statut: item.statut as FormData["statut"] });
    setEditItem(item); setShowModal(true);
  };

  const onSubmit = (data: FormData) => { console.log("Semestre saved:", data); setShowModal(false); };

  const columns: Column<Semestre>[] = [
    { key: "nom", header: "Nom", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.nom}</span> },
    { key: "alias", header: "Alias", render: (r) => <span className="font-mono text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-lg">{r.alias}</span> },
    { key: "niveau", header: "Niveau", render: (r) => <span className="text-sm text-foreground">{r.niveau}</span> },
    { key: "filiere", header: "Filière", render: (r) => <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-foreground rounded-lg">{r.filiere}</span> },
    { key: "periode", header: "Période", render: (r) => <span className="text-xs text-muted-foreground">{r.periode}</span> },
    { key: "statut", header: "Statut", render: (r) => <StatusBadge status={r.statut} /> },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
          {r.statut !== "clos" && (
            <button onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium border border-border rounded-lg hover:bg-muted text-muted-foreground transition-colors">
              <Lock size={11} /> Clôturer
            </button>
          )}
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-muted-foreground hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Semestres" }]}
        title="Semestres"
        subtitle={`${actifs} actifs · ${clos} clôturés`}
        actions={
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouveau Semestre
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Calendar} label="Total Semestres" value={SEMESTRES.length} accentColor="#4f46e5" />
        <KPICard icon={Calendar} label="En cours" value={actifs} accentColor="#10b981" />
        <KPICard icon={Calendar} label="Clôturés" value={clos} accentColor="#64748b" />
      </div>
      <DataTable columns={columns} data={SEMESTRES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher un semestre..." />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier le semestre" : "Nouveau semestre"} subtitle="Associez le semestre à un niveau d'études">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom *</label>
              <input {...form.register("nom")} placeholder="ex: Semestre 1" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Alias *</label>
              <input {...form.register("alias")} placeholder="ex: S1" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase font-mono" />
              {form.formState.errors.alias && <p className="text-xs text-red-500 mt-1">{form.formState.errors.alias.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Niveau *</label>
              <select {...form.register("niveauId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner un niveau</option>
                {NIVEAUX.map((n) => {
                  const f = FILIERES.find((f) => f.id === n.filiereId);
                  return <option key={n.id} value={n.id}>{n.nom} — {f?.code}</option>;
                })}
              </select>
              {form.formState.errors.niveauId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.niveauId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Période *</label>
              <input {...form.register("periode")} placeholder="ex: Sep 2025 – Jan 2026" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.periode && <p className="text-xs text-red-500 mt-1">{form.formState.errors.periode.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Statut *</label>
              <select {...form.register("statut")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="futur">À venir</option>
                <option value="actif">Actif</option>
                <option value="clos">Clôturé</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer le semestre"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
