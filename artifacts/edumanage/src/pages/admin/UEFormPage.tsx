import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { FILIERES, NIVEAUX, SEMESTRES } from "@/data/mockData";

interface FormData {
  code: string;
  libelle: string;
  credits: number;
  filiereId: string;
  niveauId: string;
  semestreId: string;
  type: "Fondamentale" | "Spécialité" | "Transversale" | "Optionnelle";
  description?: string;
}

interface Props { id?: string; }

export default function UEFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: { code: "", libelle: "", credits: 6, filiereId: "", niveauId: "", semestreId: "", type: "Fondamentale", description: "" },
  });

  const selectedFiliereId = watch("filiereId");
  const filteredNiveaux = selectedFiliereId ? NIVEAUX.filter((n) => n.filiereId === selectedFiliereId) : NIVEAUX;
  const selectedNiveauId = watch("niveauId");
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
        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code UE *</label>
              <input {...register("code", { required: "Code requis", minLength: { value: 2, message: "Minimum 2 caractères" } })} placeholder="ex: UE-INFO101" className={`${inputClass} uppercase font-mono`} />
              {errors.code && <p className="text-xs text-red-500 mt-1">{errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Crédits ECTS *</label>
              <input {...register("credits", { required: "Crédits requis", valueAsNumber: true, min: { value: 1, message: "Minimum 1 crédit" }, max: { value: 30, message: "Maximum 30" } })} type="number" min={1} max={30} className={inputClass} />
              {errors.credits && <p className="text-xs text-red-500 mt-1">{errors.credits.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Libellé complet *</label>
              <input {...register("libelle", { required: "Libellé requis", minLength: { value: 3, message: "Minimum 3 caractères" } })} placeholder="ex: Algorithmique et Programmation" className={inputClass} />
              {errors.libelle && <p className="text-xs text-red-500 mt-1">{errors.libelle.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière *</label>
              <select {...register("filiereId", { required: "Filière requise" })} onChange={(e) => { setValue("filiereId", e.target.value); setValue("niveauId", ""); setValue("semestreId", ""); }} className={inputClass}>
                <option value="">Sélectionner</option>
                {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code} — {f.nom}</option>)}
              </select>
              {errors.filiereId && <p className="text-xs text-red-500 mt-1">{errors.filiereId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Type *</label>
              <select {...register("type")} className={inputClass}>
                <option value="Fondamentale">Fondamentale</option>
                <option value="Spécialité">Spécialité</option>
                <option value="Transversale">Transversale</option>
                <option value="Optionnelle">Optionnelle</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Niveau *</label>
              <select {...register("niveauId", { required: "Niveau requis" })} onChange={(e) => { setValue("niveauId", e.target.value); setValue("semestreId", ""); }} className={inputClass}>
                <option value="">Sélectionner</option>
                {filteredNiveaux.map((n) => <option key={n.id} value={n.id}>{n.nom} ({n.alias})</option>)}
              </select>
              {errors.niveauId && <p className="text-xs text-red-500 mt-1">{errors.niveauId.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Semestre *</label>
              <select {...register("semestreId", { required: "Semestre requis" })} className={inputClass}>
                <option value="">Sélectionner</option>
                {filteredSemestres.map((s) => <option key={s.id} value={s.id}>{s.nom} ({s.alias})</option>)}
              </select>
              {errors.semestreId && <p className="text-xs text-red-500 mt-1">{errors.semestreId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Description (optionnel)</label>
              <textarea {...register("description")} rows={3} placeholder="Objectifs pédagogiques, compétences visées..." className={`${inputClass} resize-none`} />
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
