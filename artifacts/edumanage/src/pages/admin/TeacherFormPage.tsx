import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";

const schema = z.object({
  prenom: z.string().min(2, "Prénom requis"),
  nom: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().min(8, "Téléphone requis"),
  specialite: z.string().min(2, "Spécialité requise"),
  grade: z.enum(["Permanent", "Vacataire", "Contractuel"]),
  tauxHoraire: z.coerce.number().min(0, "Taux requis"),
  adresse: z.string().optional(),
  cni: z.string().optional(),
  rib: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function TeacherFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-6" style={{ boxShadow: "var(--shadow-sm)" }}>
          {/* Identité */}
          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">Identité</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Prénom *</label>
                <input {...form.register("prenom")} placeholder="ex: Cheikh" className={inputClass} />
                {form.formState.errors.prenom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.prenom.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom *</label>
                <input {...form.register("nom")} placeholder="ex: FALL" className={`${inputClass} uppercase`} />
                {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">N° CNI / Passeport</label>
                <input {...form.register("cni")} placeholder="ex: 1234567890123" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Adresse</label>
                <input {...form.register("adresse")} placeholder="Quartier, ville" className={inputClass} />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">Contact</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Email professionnel *</label>
                <input {...form.register("email")} type="email" placeholder="ex: cheikh.fall@univ.sn" className={inputClass} />
                {form.formState.errors.email && <p className="text-xs text-red-500 mt-1">{form.formState.errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Téléphone *</label>
                <input {...form.register("telephone")} placeholder="ex: 77 123 45 67" className={inputClass} />
                {form.formState.errors.telephone && <p className="text-xs text-red-500 mt-1">{form.formState.errors.telephone.message}</p>}
              </div>
            </div>
          </div>

          {/* Profil académique */}
          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">Profil académique</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Spécialité / Domaine *</label>
                <input {...form.register("specialite")} placeholder="ex: Algorithmique & Intelligence Artificielle" className={inputClass} />
                {form.formState.errors.specialite && <p className="text-xs text-red-500 mt-1">{form.formState.errors.specialite.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Grade *</label>
                <select {...form.register("grade")} className={inputClass}>
                  <option value="Permanent">Permanent</option>
                  <option value="Vacataire">Vacataire</option>
                  <option value="Contractuel">Contractuel</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Taux horaire (FCFA) *</label>
                <input {...form.register("tauxHoraire")} type="number" min={0} className={inputClass} />
                {form.formState.errors.tauxHoraire && <p className="text-xs text-red-500 mt-1">{form.formState.errors.tauxHoraire.message}</p>}
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">RIB bancaire (pour virements)</label>
                <input {...form.register("rib")} placeholder="ex: SN123456789012345678" className={inputClass} />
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
