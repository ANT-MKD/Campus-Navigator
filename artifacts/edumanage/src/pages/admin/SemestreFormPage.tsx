import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { NIVEAUX, FILIERES } from "@/data/mockData";

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  alias: z.string().min(1, "Alias requis"),
  niveauId: z.string().min(1, "Niveau requis"),
  periode: z.string().min(3, "Période requise"),
  statut: z.enum(["actif", "futur", "clos"]),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function SemestreFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", alias: "", niveauId: "", periode: "", statut: "futur" },
  });

  const onSubmit = (data: FormData) => {
    console.log("Semestre saved:", data);
    setLocation("/admin/semestres");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Semestres", href: "/admin/semestres" }, { label: isEdit ? "Modifier" : "Nouveau" }]}
        title={isEdit ? "Modifier le semestre" : "Nouveau semestre"}
        subtitle="Associez le semestre à un niveau d'études"
        actions={
          <button onClick={() => setLocation("/admin/semestres")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom *</label>
              <input {...form.register("nom")} placeholder="ex: Semestre 1" className={inputClass} />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Alias *</label>
              <input {...form.register("alias")} placeholder="ex: S1" className={`${inputClass} uppercase font-mono`} />
              {form.formState.errors.alias && <p className="text-xs text-red-500 mt-1">{form.formState.errors.alias.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Niveau *</label>
              <select {...form.register("niveauId")} className={inputClass}>
                <option value="">Sélectionner un niveau</option>
                {NIVEAUX.map((n) => {
                  const f = FILIERES.find((f) => f.id === n.filiereId);
                  return <option key={n.id} value={n.id}>{n.nom} ({n.alias}) — {f?.code}</option>;
                })}
              </select>
              {form.formState.errors.niveauId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.niveauId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Période *</label>
              <input {...form.register("periode")} placeholder="ex: Septembre 2025 – Janvier 2026" className={inputClass} />
              {form.formState.errors.periode && <p className="text-xs text-red-500 mt-1">{form.formState.errors.periode.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Statut *</label>
              <select {...form.register("statut")} className={inputClass}>
                <option value="futur">À venir</option>
                <option value="actif">Actif</option>
                <option value="clos">Clôturé</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-border">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Créer le semestre"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/semestres")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
