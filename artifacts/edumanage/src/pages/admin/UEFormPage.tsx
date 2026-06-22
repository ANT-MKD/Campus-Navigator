import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { FILIERES, NIVEAUX, SEMESTRES } from "@/data/mockData";

const schema = z.object({
  code: z.string().min(2, "Code requis"),
  libelle: z.string().min(3, "Libellé requis"),
  credits: z.coerce.number().min(1, "Crédits requis").max(30),
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  semestreId: z.string().min(1, "Semestre requis"),
  type: z.enum(["Fondamentale", "Spécialité", "Transversale", "Optionnelle"]),
  description: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function UEFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { code: "", libelle: "", credits: 6, filiereId: "", niveauId: "", semestreId: "", type: "Fondamentale", description: "" },
  });

  const selectedFiliereId = form.watch("filiereId");
  const filteredNiveaux = selectedFiliereId ? NIVEAUX.filter((n) => n.filiereId === selectedFiliereId) : NIVEAUX;
  const selectedNiveauId = form.watch("niveauId");
  const filteredSemestres = selectedNiveauId ? SEMESTRES.filter((s) => s.niveauId === selectedNiveauId) : SEMESTRES;

  const onSubmit = (data: FormData) => {
    console.log("UE saved:", data);
    setLocation("/admin/ues");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "UE", href: "/admin/ues" }, { label: isEdit ? "Modifier" : "Nouvelle" }]}
        title={isEdit ? "Modifier l'Unité d'Enseignement" : "Nouvelle Unité d'Enseignement (UE)"}
        subtitle="Configurez l'UE, ses crédits ECTS et son positionnement pédagogique"
        actions={
          <button onClick={() => setLocation("/admin/ues")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code UE *</label>
              <input {...form.register("code")} placeholder="ex: UE-INFO101" className={`${inputClass} uppercase font-mono`} />
              {form.formState.errors.code && <p className="text-xs text-red-500 mt-1">{form.formState.errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Crédits ECTS *</label>
              <input {...form.register("credits")} type="number" min={1} max={30} className={inputClass} />
              {form.formState.errors.credits && <p className="text-xs text-red-500 mt-1">{form.formState.errors.credits.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Libellé complet *</label>
              <input {...form.register("libelle")} placeholder="ex: Algorithmique et Programmation" className={inputClass} />
              {form.formState.errors.libelle && <p className="text-xs text-red-500 mt-1">{form.formState.errors.libelle.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière *</label>
              <select {...form.register("filiereId")} onChange={(e) => { form.setValue("filiereId", e.target.value); form.setValue("niveauId", ""); form.setValue("semestreId", ""); }} className={inputClass}>
                <option value="">Sélectionner</option>
                {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code} — {f.nom}</option>)}
              </select>
              {form.formState.errors.filiereId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.filiereId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Type *</label>
              <select {...form.register("type")} className={inputClass}>
                <option value="Fondamentale">Fondamentale</option>
                <option value="Spécialité">Spécialité</option>
                <option value="Transversale">Transversale</option>
                <option value="Optionnelle">Optionnelle</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Niveau *</label>
              <select {...form.register("niveauId")} onChange={(e) => { form.setValue("niveauId", e.target.value); form.setValue("semestreId", ""); }} className={inputClass}>
                <option value="">Sélectionner</option>
                {filteredNiveaux.map((n) => <option key={n.id} value={n.id}>{n.nom} ({n.alias})</option>)}
              </select>
              {form.formState.errors.niveauId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.niveauId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Semestre *</label>
              <select {...form.register("semestreId")} className={inputClass}>
                <option value="">Sélectionner</option>
                {filteredSemestres.map((s) => <option key={s.id} value={s.id}>{s.nom} ({s.alias})</option>)}
              </select>
              {form.formState.errors.semestreId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.semestreId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Description (optionnel)</label>
              <textarea {...form.register("description")} rows={3} placeholder="Objectifs pédagogiques, compétences visées..." className={`${inputClass} resize-none`} />
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-border">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Créer l'UE"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/ues")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
