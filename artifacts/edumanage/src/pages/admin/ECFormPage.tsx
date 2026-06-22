import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { UES, ENSEIGNANTS } from "@/data/mockData";

interface FormData {
  code: string;
  libelle: string;
  ueId: string;
  coeff: number;
  credits: number;
  volCm: number;
  volTd: number;
  volTp: number;
  responsableId: string;
}

interface Props { id?: string; }

export default function ECFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: { code: "", libelle: "", ueId: "", coeff: 2, credits: 2, volCm: 30, volTd: 15, volTp: 0, responsableId: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log("EC saved:", data);
    setLocation("/admin/ecs");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "EC", href: "/admin/ecs" }, { label: isEdit ? "Modifier" : "Nouvel" }]}
        title={isEdit ? "Modifier l'Élément Constitutif" : "Nouvel Élément Constitutif (EC)"}
        subtitle="Configurez l'EC, son coefficient, ses volumes horaires et son responsable"
        actions={
          <button onClick={() => setLocation("/admin/ecs")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code EC *</label>
              <input {...register("code", { required: "Code requis", minLength: { value: 2, message: "Minimum 2 caractères" } })} placeholder="ex: EC-INFO1011" className={`${inputClass} uppercase font-mono`} />
              {errors.code && <p className="text-xs text-red-500 mt-1">{errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">UE Parente *</label>
              <select {...register("ueId", { required: "UE parente requise" })} className={inputClass}>
                <option value="">Sélectionner une UE</option>
                {UES.map((u) => <option key={u.id} value={u.id}>{u.code} — {u.libelle}</option>)}
              </select>
              {errors.ueId && <p className="text-xs text-red-500 mt-1">{errors.ueId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Libellé de l'EC *</label>
              <input {...register("libelle", { required: "Libellé requis", minLength: { value: 3, message: "Minimum 3 caractères" } })} placeholder="ex: Architecture des Ordinateurs" className={inputClass} />
              {errors.libelle && <p className="text-xs text-red-500 mt-1">{errors.libelle.message}</p>}
            </div>
            <div className="col-span-2">
              <p className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wide">Pondération</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Coefficient *</label>
                  <input {...register("coeff", { required: true, valueAsNumber: true, min: 1 })} type="number" min={1} max={10} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Crédits ECTS *</label>
                  <input {...register("credits", { required: true, valueAsNumber: true, min: 1 })} type="number" min={1} max={20} className={inputClass} />
                </div>
              </div>
            </div>
            <div className="col-span-2">
              <p className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wide">Volumes horaires</p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">CM (heures)</label>
                  <input {...register("volCm", { valueAsNumber: true, min: 0 })} type="number" min={0} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">TD (heures)</label>
                  <input {...register("volTd", { valueAsNumber: true, min: 0 })} type="number" min={0} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">TP (heures)</label>
                  <input {...register("volTp", { valueAsNumber: true, min: 0 })} type="number" min={0} className={inputClass} />
                </div>
              </div>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Enseignant responsable *</label>
              <select {...register("responsableId", { required: "Responsable requis" })} className={inputClass}>
                <option value="">Sélectionner un enseignant</option>
                {ENSEIGNANTS.map((e) => <option key={e.id} value={e.id}>{e.prenom} {e.nom} — {e.specialite}</option>)}
              </select>
              {errors.responsableId && <p className="text-xs text-red-500 mt-1">{errors.responsableId.message}</p>}
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-border">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Créer l'EC"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/ecs")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
