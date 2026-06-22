import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { UES, ENSEIGNANTS } from "@/data/mockData";

const schema = z.object({
  code: z.string().min(2, "Code requis"),
  libelle: z.string().min(3, "Libellé requis"),
  ueId: z.string().min(1, "UE parente requise"),
  coeff: z.coerce.number().min(1, "Coefficient requis"),
  credits: z.coerce.number().min(1, "Crédits requis"),
  volCm: z.coerce.number().min(0),
  volTd: z.coerce.number().min(0),
  volTp: z.coerce.number().min(0),
  responsableId: z.string().min(1, "Responsable requis"),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function ECFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code EC *</label>
              <input {...form.register("code")} placeholder="ex: EC-INFO1011" className={`${inputClass} uppercase font-mono`} />
              {form.formState.errors.code && <p className="text-xs text-red-500 mt-1">{form.formState.errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">UE Parente *</label>
              <select {...form.register("ueId")} className={inputClass}>
                <option value="">Sélectionner une UE</option>
                {UES.map((u) => <option key={u.id} value={u.id}>{u.code} — {u.libelle}</option>)}
              </select>
              {form.formState.errors.ueId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.ueId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Libellé de l'EC *</label>
              <input {...form.register("libelle")} placeholder="ex: Architecture des Ordinateurs" className={inputClass} />
              {form.formState.errors.libelle && <p className="text-xs text-red-500 mt-1">{form.formState.errors.libelle.message}</p>}
            </div>

            <div className="col-span-2">
              <p className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wide">Pondération</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Coefficient *</label>
                  <input {...form.register("coeff")} type="number" min={1} max={10} className={inputClass} />
                  {form.formState.errors.coeff && <p className="text-xs text-red-500 mt-1">{form.formState.errors.coeff.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Crédits ECTS *</label>
                  <input {...form.register("credits")} type="number" min={1} max={20} className={inputClass} />
                  {form.formState.errors.credits && <p className="text-xs text-red-500 mt-1">{form.formState.errors.credits.message}</p>}
                </div>
              </div>
            </div>

            <div className="col-span-2">
              <p className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wide">Volumes horaires</p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">CM (heures)</label>
                  <input {...form.register("volCm")} type="number" min={0} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">TD (heures)</label>
                  <input {...form.register("volTd")} type="number" min={0} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">TP (heures)</label>
                  <input {...form.register("volTp")} type="number" min={0} className={inputClass} />
                </div>
              </div>
            </div>

            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Enseignant responsable *</label>
              <select {...form.register("responsableId")} className={inputClass}>
                <option value="">Sélectionner un enseignant</option>
                {ENSEIGNANTS.map((e) => <option key={e.id} value={e.id}>{e.prenom} {e.nom} — {e.specialite}</option>)}
              </select>
              {form.formState.errors.responsableId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.responsableId.message}</p>}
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
