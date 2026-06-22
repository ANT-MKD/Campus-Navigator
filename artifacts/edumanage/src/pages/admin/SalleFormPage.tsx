import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save, Wifi, Monitor, Wind, Building2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";

const TYPES_SALLE = ["Amphithéâtre", "Salle de cours", "Laboratoire", "Salle TD", "Bibliothèque", "Salle de conférence"];
const BATIMENTS = ["Bloc A", "Bloc B", "Bloc C", "Bloc D", "Bâtiment central"];
const EQUIPEMENTS_LISTE = ["Wifi", "Projecteur", "Climatisation", "Ordinateurs", "Tableau blanc", "Sonorisation", "Tableau noir"];
const EQUIP_ICONS: Record<string, React.ElementType> = { Wifi, Projecteur: Monitor, Climatisation: Wind, Ordinateurs: Monitor };

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  type: z.string().min(1, "Type requis"),
  capacite: z.coerce.number().min(1, "Capacité requise"),
  batiment: z.string().min(1, "Bâtiment requis"),
  etage: z.string().optional(),
  statut: z.enum(["actif", "en_maintenance", "inactif"]),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function SalleFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;
  const [selectedEquip, setSelectedEquip] = useState<string[]>([]);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", type: "Salle de cours", capacite: 40, batiment: "Bloc A", etage: "", statut: "actif" },
  });

  const toggleEquip = (eq: string) =>
    setSelectedEquip((prev) => prev.includes(eq) ? prev.filter((e) => e !== eq) : [...prev, eq]);

  const onSubmit = (data: FormData) => {
    console.log("Salle saved:", { ...data, equipements: selectedEquip });
    setLocation("/admin/salles");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Salles", href: "/admin/salles" }, { label: isEdit ? "Modifier" : "Nouvelle" }]}
        title={isEdit ? "Modifier la salle" : "Nouvelle salle"}
        subtitle="Renseignez les informations et équipements de la salle"
        actions={
          <button onClick={() => setLocation("/admin/salles")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-2xl">
        <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom / Identifiant de la salle *</label>
              <input {...form.register("nom")} placeholder="ex: Amphi C, Salle 201, Labo Info 3" className={inputClass} />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Type de salle *</label>
              <select {...form.register("type")} className={inputClass}>
                {TYPES_SALLE.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Capacité (places assises) *</label>
              <input {...form.register("capacite")} type="number" min={1} max={1000} className={inputClass} />
              {form.formState.errors.capacite && <p className="text-xs text-red-500 mt-1">{form.formState.errors.capacite.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Bâtiment *</label>
              <select {...form.register("batiment")} className={inputClass}>
                {BATIMENTS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Étage</label>
              <input {...form.register("etage")} placeholder="ex: RDC, 1er, 2ème" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Statut *</label>
              <select {...form.register("statut")} className={inputClass}>
                <option value="actif">Disponible</option>
                <option value="en_maintenance">En maintenance</option>
                <option value="inactif">Hors service</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-2">Équipements disponibles</label>
              <div className="flex flex-wrap gap-2">
                {EQUIPEMENTS_LISTE.map((eq) => {
                  const Icon = EQUIP_ICONS[eq] || Building2;
                  const active = selectedEquip.includes(eq);
                  return (
                    <button key={eq} type="button" onClick={() => toggleEquip(eq)}
                      className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl border-2 transition-all ${active ? "bg-primary/10 border-primary text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                      <Icon size={12} /> {eq}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-border">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Créer la salle"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/salles")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
