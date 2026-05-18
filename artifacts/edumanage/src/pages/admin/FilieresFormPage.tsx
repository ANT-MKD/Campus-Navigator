import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { ENSEIGNANTS } from "@/data/mockData";

const schema = z.object({
  nom: z.string().min(3, "Nom requis"),
  code: z.string().min(2, "Code requis").max(10),
  responsableId: z.string().min(1, "Responsable requis"),
  statut: z.enum(["actif", "inactif"]),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface FilieresFormPageProps {
  id?: string;
}

export default function FilieresFormPage({ id }: FilieresFormPageProps) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", code: "", responsableId: "", statut: "actif", description: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log("Filière saved:", data);
    setLocation("/admin/filieres");
  };

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Filières", href: "/admin/filieres" }, { label: isEdit ? "Modifier" : "Nouvelle" }]}
        title={isEdit ? "Modifier la filière" : "Nouvelle Filière"}
        actions={
          <button onClick={() => setLocation("/admin/filieres")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom de la filière *</label>
              <input
                {...form.register("nom")}
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                placeholder="ex: Licence Pro Informatique de Gestion"
                data-testid="input-nom"
              />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code *</label>
              <input
                {...form.register("code")}
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary uppercase font-mono"
                placeholder="ex: LPIG"
                data-testid="input-code"
              />
              {form.formState.errors.code && <p className="text-xs text-red-500 mt-1">{form.formState.errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Statut *</label>
              <select
                {...form.register("statut")}
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                data-testid="select-statut"
              >
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Responsable de filière *</label>
              <select
                {...form.register("responsableId")}
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                data-testid="select-responsable"
              >
                <option value="">Sélectionner un responsable</option>
                {ENSEIGNANTS.map((e) => (
                  <option key={e.id} value={e.id}>{e.prenom} {e.nom}</option>
                ))}
              </select>
              {form.formState.errors.responsableId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.responsableId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Description</label>
              <textarea
                {...form.register("description")}
                rows={3}
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                placeholder="Description courte de la filière..."
                data-testid="textarea-description"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
              data-testid="btn-save"
            >
              <Save size={15} /> {isEdit ? "Enregistrer les modifications" : "Créer la filière"}
            </button>
            <button
              type="button"
              onClick={() => setLocation("/admin/filieres")}
              className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
