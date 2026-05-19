import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, Layers, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { NIVEAUX, FILIERES } from "@/data/mockData";

type Niveau = typeof NIVEAUX[0];

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  alias: z.string().min(1, "Alias requis").max(8),
  cycle: z.enum(["Licence", "Master", "BTS", "Doctorat"]),
  filiereId: z.string().min(1, "Filière requise"),
});
type FormData = z.infer<typeof schema>;

const CYCLE_COLORS: Record<string, string> = { Licence: "#4f46e5", Master: "#8b5cf6", BTS: "#f59e0b", Doctorat: "#10b981" };

export default function NiveauxPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Niveau | null>(null);

  const cycles = [...new Set(NIVEAUX.map((n) => n.cycle))];

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", alias: "", cycle: "Licence", filiereId: "" },
  });

  const openNew = () => { form.reset({ nom: "", alias: "", cycle: "Licence", filiereId: "" }); setEditItem(null); setShowModal(true); };
  const openEdit = (item: Niveau) => { form.reset({ nom: item.nom, alias: item.alias, cycle: item.cycle as FormData["cycle"], filiereId: item.filiereId }); setEditItem(item); setShowModal(true); };

  const onSubmit = (data: FormData) => {
    console.log("Niveau saved:", data);
    setShowModal(false);
  };

  const columns: Column<Niveau>[] = [
    { key: "nom", header: "Nom", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.nom}</span> },
    {
      key: "alias",
      header: "Alias",
      render: (r) => (
        <span className="font-mono text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-lg" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {r.alias}
        </span>
      ),
    },
    {
      key: "cycle",
      header: "Cycle LMD",
      render: (r) => (
        <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: `${CYCLE_COLORS[r.cycle] ?? "#64748b"}15`, color: CYCLE_COLORS[r.cycle] ?? "#64748b" }}>
          {r.cycle}
        </span>
      ),
    },
    {
      key: "filiereId",
      header: "Filière",
      render: (r) => {
        const f = FILIERES.find((f) => f.id === r.filiereId);
        return <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-foreground rounded-lg">{f?.code ?? r.filiere}</span>;
      },
    },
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
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Niveaux" }]}
        title="Niveaux d'études"
        subtitle={`${NIVEAUX.length} niveaux configurés dans ${FILIERES.length} filières`}
        actions={
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouveau Niveau
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Layers} label="Total Niveaux" value={NIVEAUX.length} accentColor="#4f46e5" />
        <KPICard icon={Layers} label="Cycles" value={cycles.length} accentColor="#10b981" />
        <KPICard icon={Layers} label="Filières couvertes" value={FILIERES.length} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={NIVEAUX as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher un niveau..." />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier le niveau" : "Nouveau niveau d'études"} subtitle="Configurez le cycle et la filière associée">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom du niveau *</label>
              <input {...form.register("nom")} placeholder="ex: Licence 1" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Alias *</label>
              <input {...form.register("alias")} placeholder="ex: L1" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary uppercase font-mono" />
              {form.formState.errors.alias && <p className="text-xs text-red-500 mt-1">{form.formState.errors.alias.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Cycle LMD *</label>
              <select {...form.register("cycle")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                <option value="Licence">Licence</option>
                <option value="Master">Master</option>
                <option value="BTS">BTS</option>
                <option value="Doctorat">Doctorat</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière *</label>
              <select {...form.register("filiereId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                <option value="">Sélectionner une filière</option>
                {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code} — {f.nom}</option>)}
              </select>
              {form.formState.errors.filiereId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.filiereId.message}</p>}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer le niveau"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
