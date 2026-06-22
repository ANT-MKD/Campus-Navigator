import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";

interface FormData {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  specialite: string;
  grade: "Permanent" | "Vacataire" | "Contractuel";
  tauxHoraire: number;
  adresse?: string;
  cni?: string;
  rib?: string;
}

interface Props { id?: string; }

export default function TeacherFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: { prenom: "", nom: "", email: "", telephone: "", specialite: "", grade: "Vacataire", tauxHoraire: 15000, adresse: "", cni: "", rib: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log("Enseignant saved:", data);
    setLocation("/admin/teachers");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Utilisateurs" }, { label: "Enseignants", href: "/admin/teachers" }, { label: isEdit ? "Modifier" : "Ajouter" }]}
        title={isEdit ? "Modifier l'enseignant" : "Ajouter un enseignant"}
        subtitle="Renseignez les informations personnelles et professionnelles"
        actions={
          <button onClick={() => setLocation("/admin/teachers")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-6" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">Identité</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Prénom *</label>
                <input {...register("prenom", { required: "Prénom requis", minLength: { value: 2, message: "Minimum 2 caractères" } })} placeholder="ex: Cheikh" className={inputClass} />
                {errors.prenom && <p className="text-xs text-red-500 mt-1">{errors.prenom.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom *</label>
                <input {...register("nom", { required: "Nom requis", minLength: { value: 2, message: "Minimum 2 caractères" } })} placeholder="ex: FALL" className={`${inputClass} uppercase`} />
                {errors.nom && <p className="text-xs text-red-500 mt-1">{errors.nom.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">N° CNI / Passeport</label>
                <input {...register("cni")} placeholder="ex: 1234567890123" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Adresse</label>
                <input {...register("adresse")} placeholder="Quartier, ville" className={inputClass} />
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">Contact</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Email professionnel *</label>
                <input {...register("email", { required: "Email requis", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email invalide" } })} type="email" placeholder="ex: cheikh.fall@univ.sn" className={inputClass} />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Téléphone *</label>
                <input {...register("telephone", { required: "Téléphone requis", minLength: { value: 8, message: "Numéro invalide" } })} placeholder="ex: 77 123 45 67" className={inputClass} />
                {errors.telephone && <p className="text-xs text-red-500 mt-1">{errors.telephone.message}</p>}
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">Profil académique</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Spécialité / Domaine *</label>
                <input {...register("specialite", { required: "Spécialité requise", minLength: { value: 2, message: "Minimum 2 caractères" } })} placeholder="ex: Algorithmique & Intelligence Artificielle" className={inputClass} />
                {errors.specialite && <p className="text-xs text-red-500 mt-1">{errors.specialite.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Grade *</label>
                <select {...register("grade")} className={inputClass}>
                  <option value="Permanent">Permanent</option>
                  <option value="Vacataire">Vacataire</option>
                  <option value="Contractuel">Contractuel</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Taux horaire (FCFA) *</label>
                <input {...register("tauxHoraire", { required: true, valueAsNumber: true, min: 0 })} type="number" min={0} className={inputClass} />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">RIB bancaire (pour virements)</label>
                <input {...register("rib")} placeholder="ex: SN123456789012345678" className={inputClass} />
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-border">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Ajouter l'enseignant"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/teachers")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
