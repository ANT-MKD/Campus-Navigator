import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Save, Calendar } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { FILIERES, NIVEAUX, ANNEES_ACADEMIQUES } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";

const MOIS_SCOLARITE = ["Octobre", "Novembre", "Décembre", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin"];

const schema = z.object({
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  annee: z.string().min(1, "Année requise"),
  inscription: z.coerce.number().min(0),
  scolariteAnnuelle: z.coerce.number().min(0, "Scolarité annuelle requise"),
  fraisDivers: z.coerce.number().min(0),
});
type FormData = z.infer<typeof schema>;

interface Props { id?: string; }

export default function FraisFormPage({ id }: Props) {
  const [, setLocation] = useLocation();
  const isEdit = !!id;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { filiereId: "", niveauId: "", annee: "2025-2026", inscription: 150000, scolariteAnnuelle: 600000, fraisDivers: 50000 },
  });

  const selectedFiliereId = form.watch("filiereId");
  const filteredNiveaux = selectedFiliereId ? NIVEAUX.filter((n) => n.filiereId === selectedFiliereId) : NIVEAUX;

  const inscription = Number(form.watch("inscription")) || 0;
  const scolariteAnnuelle = Number(form.watch("scolariteAnnuelle")) || 0;
  const fraisDivers = Number(form.watch("fraisDivers")) || 0;
  const mensualite = Math.round(scolariteAnnuelle / 9);
  const totalAnnuel = inscription + scolariteAnnuelle + fraisDivers;

  const onSubmit = (data: FormData) => {
    console.log("Frais saved:", data);
    setLocation("/admin/frais");
  };

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Finances" }, { label: "Config. Frais", href: "/admin/frais" }, { label: isEdit ? "Modifier" : "Nouvelle grille" }]}
        title={isEdit ? "Modifier la grille tarifaire" : "Nouvelle grille tarifaire"}
        subtitle="Définissez les frais de scolarité échelonnés sur 9 mois"
        actions={
          <button onClick={() => setLocation("/admin/frais")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />
      <div className="max-w-3xl space-y-4">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Identification</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière *</label>
                <select {...form.register("filiereId")} onChange={(e) => { form.setValue("filiereId", e.target.value); form.setValue("niveauId", ""); }} className={inputClass}>
                  <option value="">Sélectionner</option>
                  {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code}</option>)}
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
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Année académique *</label>
                <select {...form.register("annee")} className={inputClass}>
                  {ANNEES_ACADEMIQUES.map((a) => <option key={a.id} value={a.libelle}>{a.libelle}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Montants</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Frais d'inscription (FCFA)</label>
                <input {...form.register("inscription")} type="number" min={0} className={inputClass} />
                <p className="text-[10px] text-muted-foreground mt-1">Versé à l'inscription</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Scolarité annuelle (FCFA) *</label>
                <input {...form.register("scolariteAnnuelle")} type="number" min={0} className={inputClass} />
                <p className="text-[10px] text-muted-foreground mt-1">Étalée sur 9 mensualités</p>
                {form.formState.errors.scolariteAnnuelle && <p className="text-xs text-red-500 mt-1">{form.formState.errors.scolariteAnnuelle.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Frais divers (FCFA)</label>
                <input {...form.register("fraisDivers")} type="number" min={0} className={inputClass} />
                <p className="text-[10px] text-muted-foreground mt-1">Bibliothèque, matériel, etc.</p>
              </div>
            </div>
          </div>

          {/* Échéancier automatique */}
          <div className="bg-card border border-border rounded-xl p-6" style={{ boxShadow: "var(--shadow-sm)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={16} className="text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Échéancier de scolarité sur 9 mois</h3>
              <span className="ml-auto text-xs text-muted-foreground font-mono">{formatCFA(mensualite)} / mois</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {MOIS_SCOLARITE.map((mois, i) => (
                <div key={mois} className="flex items-center justify-between p-3 bg-muted/40 rounded-xl">
                  <div>
                    <p className="text-xs font-medium text-foreground">{mois}</p>
                    <p className="text-[10px] text-muted-foreground">Mensualité {i + 1}/9</p>
                  </div>
                  <span className="text-xs font-bold text-primary">{formatCFA(mensualite)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-muted-foreground">Inscription</p>
                <p className="font-bold text-foreground text-sm">{formatCFA(inscription)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Scolarité (9 mois)</p>
                <p className="font-bold text-foreground text-sm">{formatCFA(scolariteAnnuelle)}</p>
              </div>
              <div className="p-2 bg-primary/10 rounded-xl">
                <p className="text-xs text-primary font-medium">Total annuel</p>
                <p className="font-bold text-primary text-sm">{formatCFA(totalAnnuel)}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {isEdit ? "Enregistrer les modifications" : "Créer la grille tarifaire"}
            </button>
            <button type="button" onClick={() => setLocation("/admin/frais")} className="px-6 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
