import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { FILIERES, NIVEAUX, ANNEES_ACADEMIQUES } from "@/data/mockData";

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  max: z.coerce.number().min(1, "Capacité requise"),
  annee: z.string().min(1, "Année requise"),
  delegue: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function ClasseFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", filiereId: "", niveauId: "", max: 35, annee: "2025-2026", delegue: "" },
  });

  const selectedFiliereId = form.watch("filiereId");
  const filteredNiveaux = selectedFiliereId ? NIVEAUX.filter((n) => n.filiereId === selectedFiliereId) : NIVEAUX;

  const onSubmit = (data: FormData) => {
    console.log("Classe saved:", data);
    setLocation("/admin/classes");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Classes", href: "/admin/classes" }, { label: isEdit ? "Modifier" : "Nouvelle" }]}
        title={isEdit ? "Modifier la classe" : "Nouvelle classe"}
        subtitle="Configurez la classe, sa filière et sa capacité"
        actions={
          <button onClick={() => setLocation("/admin/classes")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom de la classe *</label>
              <input {...form.register("nom")} placeholder="ex: L1-INFO-A" className={`${inputClass} uppercase font-mono`} />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière *</label>
              <select {...form.register("filiereId")} className={inputClass}>
                <option value="">Sélectionner</option>
                {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code} — {f.nom}</option>)}
              </select>
              {form.formState.errors.filiereId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.filiereId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Niveau *</label>
              <select {...form.register("niveauId")} className={inputClass}>
                <option value="">Sélectionner</option>
                {filteredNiveaux.map((n) => <option key={n.id} value={n.id}>{n.nom} ({n.alias})</option>)}
              </select>
              {form.formState.errors.niveauId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.niveauId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Capacité maximale *</label>
              <input {...form.register("max")} type="number" min={1} max={200} className={inputClass} />
              {form.formState.errors.max && <p className="text-xs text-red-500 mt-1">{form.formState.errors.max.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Année académique *</label>
              <select {...form.register("annee")} className={inputClass}>
                {ANNEES_ACADEMIQUES.map((a) => <option key={a.id} value={a.libelle}>{a.libelle}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Délégué de classe</label>
              <input {...form.register("delegue")} placeholder="Nom complet du délégué (optionnel)" className={inputClass} />
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-border">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Créer la classe"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/classes")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
