import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Check, DollarSign, Users, Clock, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { FormModal } from "@/components/admin/FormModal";
import { VACATIONS, ENSEIGNANTS } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Vacation = typeof VACATIONS[0];

const MOIS_OPTIONS = ["Septembre 2025", "Octobre 2025", "Novembre 2025", "Décembre 2025", "Janvier 2026", "Février 2026", "Mars 2026", "Avril 2026", "Mai 2026", "Juin 2026"];

const schema = z.object({
  enseignantId: z.string().min(1, "Enseignant requis"),
  mois: z.string().min(1, "Mois requis"),
  heuresCm: z.coerce.number().min(0),
  heuresTd: z.coerce.number().min(0),
  tauxHoraire: z.coerce.number().min(0, "Taux requis"),
  statut: z.enum(["brouillon", "valide", "paye"]),
});
type FormData = z.infer<typeof schema>;

const STATUT_STYLES: Record<string, { label: string; class: string }> = {
  paye: { label: "Payé", class: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  valide: { label: "Validé", class: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300" },
  brouillon: { label: "Brouillon", class: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300" },
};

export default function VacationsPage() {
  const [showModal, setShowModal] = useState(false);

  const totalMontant = VACATIONS.reduce((sum, v) => sum + v.montantTotal, 0);
  const totalHeures = VACATIONS.reduce((sum, v) => sum + v.heuresCm + v.heuresTd, 0);
  const profs = [...new Set(VACATIONS.map((v) => v.enseignantId))].length;
  const moyParProf = Math.round(totalMontant / profs);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { enseignantId: "", mois: "", heuresCm: 0, heuresTd: 0, tauxHoraire: 15000, statut: "brouillon" },
  });
  const onSubmit = (data: FormData) => { console.log("Vacation saved:", data); setShowModal(false); };

  const columns: Column<Vacation>[] = [
    { key: "mois", header: "Mois", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.mois}</span> },
    {
      key: "enseignant",
      header: "Enseignant",
      render: (r) => (
        <div className="flex items-center gap-2">
          <UserAvatar name={r.enseignant} size="xs" />
          <span className="text-sm font-medium text-foreground">{r.enseignant}</span>
        </div>
      ),
    },
    {
      key: "modules",
      header: "Modules",
      render: (r) => (
        <div className="flex flex-wrap gap-1">
          {r.modules.map((m) => (
            <span key={m} className="text-[10px] font-medium px-1.5 py-0.5 bg-muted rounded text-muted-foreground">{m}</span>
          ))}
        </div>
      ),
    },
    {
      key: "heuresCm",
      header: "CM",
      render: (r) => <span className="text-sm text-foreground">{r.heuresCm}h</span>,
    },
    {
      key: "heuresTd",
      header: "TD",
      render: (r) => <span className="text-sm text-foreground">{r.heuresTd}h</span>,
    },
    {
      key: "tauxHoraire",
      header: "Taux/h",
      render: (r) => <span className="text-sm text-foreground">{formatCFA(r.tauxHoraire)}</span>,
    },
    {
      key: "montantTotal",
      header: "Montant total",
      sortable: true,
      render: (r) => <span className="font-bold text-foreground">{formatCFA(r.montantTotal)}</span>,
    },
    {
      key: "statut",
      header: "Statut",
      render: (r) => {
        const s = STATUT_STYLES[r.statut] ?? { label: r.statut, class: "bg-muted text-muted-foreground" };
        return <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", s.class)}>{s.label}</span>;
      },
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
            <Pencil size={14} />
          </button>
          {r.statut === "brouillon" && (
            <button onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-colors">
              <Check size={11} /> Valider
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Finances" }, { label: "Vacations Enseignants" }]}
        title="Vacations Enseignants"
        subtitle="Gestion des rémunérations et heures déclarées"
        actions={
          <button onClick={() => { form.reset(); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvelle Vacation
          </button>
        }
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard icon={DollarSign} label="Total à payer" value={formatCFA(totalMontant)} accentColor="#4f46e5" />
        <KPICard icon={Clock} label="Heures déclarées" value={`${totalHeures}h`} accentColor="#10b981" />
        <KPICard icon={Users} label="Enseignants actifs" value={profs} accentColor="#f59e0b" />
        <KPICard icon={DollarSign} label="Moy. par enseignant" value={formatCFA(moyParProf)} accentColor="#8b5cf6" />
      </div>
      <DataTable columns={columns} data={VACATIONS as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher un enseignant..." />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title="Nouvelle vacation" subtitle="Déclarez les heures d'enseignement et calculez la rémunération">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Enseignant *</label>
              <select {...form.register("enseignantId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner un enseignant</option>
                {ENSEIGNANTS.map((e) => <option key={e.id} value={e.id}>{e.prenom} {e.nom} — {e.specialite}</option>)}
              </select>
              {form.formState.errors.enseignantId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.enseignantId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Mois *</label>
              <select {...form.register("mois")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner le mois</option>
                {MOIS_OPTIONS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              {form.formState.errors.mois && <p className="text-xs text-red-500 mt-1">{form.formState.errors.mois.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Heures CM</label>
              <input {...form.register("heuresCm")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Heures TD</label>
              <input {...form.register("heuresTd")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Taux horaire (FCFA) *</label>
              <input {...form.register("tauxHoraire")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.tauxHoraire && <p className="text-xs text-red-500 mt-1">{form.formState.errors.tauxHoraire.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Statut</label>
              <select {...form.register("statut")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="brouillon">Brouillon</option>
                <option value="valide">Validé</option>
                <option value="paye">Payé</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> Enregistrer la vacation
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
