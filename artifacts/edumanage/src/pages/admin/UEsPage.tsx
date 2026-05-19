import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, BookOpen, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { UES, FILIERES, NIVEAUX, SEMESTRES } from "@/data/mockData";

type UE = typeof UES[0];

const schema = z.object({
  code: z.string().min(2, "Code requis"),
  libelle: z.string().min(3, "Libellé requis"),
  credits: z.coerce.number().min(1, "Crédits requis"),
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  semestreId: z.string().min(1, "Semestre requis"),
  type: z.enum(["Fondamentale", "Spécialité", "Transversale", "Optionnelle"]),
});
type FormData = z.infer<typeof schema>;

export default function UEsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<UE | null>(null);

  const totalCredits = UES.reduce((sum, u) => sum + u.credits, 0);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { code: "", libelle: "", credits: 6, filiereId: "", niveauId: "", semestreId: "", type: "Fondamentale" },
  });

  const openNew = () => { form.reset({ code: "", libelle: "", credits: 6, filiereId: "", niveauId: "", semestreId: "", type: "Fondamentale" }); setEditItem(null); setShowModal(true); };
  const openEdit = (item: UE) => { form.reset({ code: item.code, libelle: item.libelle, credits: item.credits, filiereId: "", niveauId: "", semestreId: "", type: item.type as FormData["type"] }); setEditItem(item); setShowModal(true); };
  const onSubmit = (data: FormData) => { console.log("UE saved:", data); setShowModal(false); };

  const columns: Column<UE>[] = [
    { key: "code", header: "Code", render: (r) => <span className="font-mono text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-lg" style={{ fontFamily: "JetBrains Mono, monospace" }}>{r.code}</span> },
    { key: "libelle", header: "Libellé", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.libelle}</span> },
    { key: "credits", header: "Crédits ECTS", sortable: true, render: (r) => <span className="font-bold text-foreground">{r.credits} <span className="text-xs font-normal text-muted-foreground">ECTS</span></span> },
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
          <button onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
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
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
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

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier l'UE" : "Nouvelle Unité d'Enseignement"} subtitle="Configurez l'UE et ses crédits ECTS">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code *</label>
              <input {...form.register("code")} placeholder="ex: UE-INFO101" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase font-mono" />
              {form.formState.errors.code && <p className="text-xs text-red-500 mt-1">{form.formState.errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Crédits ECTS *</label>
              <input {...form.register("credits")} type="number" min={1} max={30} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.credits && <p className="text-xs text-red-500 mt-1">{form.formState.errors.credits.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Libellé *</label>
              <input {...form.register("libelle")} placeholder="ex: Algorithmique et Programmation" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.libelle && <p className="text-xs text-red-500 mt-1">{form.formState.errors.libelle.message}</p>}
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
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Semestre *</label>
              <select {...form.register("semestreId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner</option>
                {SEMESTRES.map((s) => <option key={s.id} value={s.id}>{s.nom} — {s.filiere}</option>)}
              </select>
              {form.formState.errors.semestreId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.semestreId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Type *</label>
              <select {...form.register("type")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="Fondamentale">Fondamentale</option>
                <option value="Spécialité">Spécialité</option>
                <option value="Transversale">Transversale</option>
                <option value="Optionnelle">Optionnelle</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer l'UE"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
