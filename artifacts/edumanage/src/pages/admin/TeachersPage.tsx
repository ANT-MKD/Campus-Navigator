import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Eye, Pencil, Users, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { FormModal } from "@/components/admin/FormModal";
import { ENSEIGNANTS } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";

const schema = z.object({
  prenom: z.string().min(2, "Prénom requis"),
  nom: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().min(8, "Téléphone requis"),
  specialite: z.string().min(2, "Spécialité requise"),
  grade: z.enum(["Permanent", "Vacataire", "Contractuel"]),
  tauxHoraire: z.coerce.number().min(0, "Taux requis"),
});
type FormData = z.infer<typeof schema>;

type Enseignant = typeof ENSEIGNANTS[0];

const GRADE_COLORS: Record<string, { bg: string; text: string }> = {
  Permanent: { bg: "#ecfdf5", text: "#10b981" },
  Vacataire: { bg: "#fffbeb", text: "#f59e0b" },
  Contractuel: { bg: "#eff6ff", text: "#3b82f6" },
};

export default function TeachersPage() {
  const [, setLocation] = useLocation();
  const [showModal, setShowModal] = useState(false);
  const permanents = ENSEIGNANTS.filter((e) => e.grade === "Permanent").length;
  const vacataires = ENSEIGNANTS.filter((e) => e.grade === "Vacataire").length;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { prenom: "", nom: "", email: "", telephone: "", specialite: "", grade: "Vacataire", tauxHoraire: 15000 },
  });

  const onSubmit = (data: FormData) => { console.log("Enseignant saved:", data); setShowModal(false); };

  const columns: Column<Enseignant>[] = [
    {
      key: "nom",
      header: "Enseignant",
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <UserAvatar name={`${r.prenom} ${r.nom}`} size="sm" />
          <div>
            <div className="font-medium text-foreground text-sm">{r.prenom} {r.nom}</div>
            <div className="text-[10px] text-muted-foreground">{r.specialite}</div>
          </div>
        </div>
      ),
    },
    {
      key: "matricule",
      header: "Matricule",
      render: (r) => (
        <span className="text-xs font-mono font-bold text-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {r.matricule}
        </span>
      ),
    },
    {
      key: "grade",
      header: "Grade",
      render: (r) => {
        const c = GRADE_COLORS[r.grade] ?? { bg: "#f1f5f9", text: "#64748b" };
        return (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: c.bg, color: c.text }}>
            {r.grade}
          </span>
        );
      },
    },
    {
      key: "tauxHoraire",
      header: "Taux/h",
      sortable: true,
      render: (r) => <span className="font-medium text-foreground">{formatCFA(r.tauxHoraire)}</span>,
    },
    {
      key: "modulesAssignes",
      header: "Modules",
      render: (r) => (
        <span className="inline-flex items-center justify-center w-7 h-7 bg-primary/10 text-primary rounded-full text-xs font-bold">
          {r.modulesAssignes}
        </span>
      ),
    },
    {
      key: "heuresMois",
      header: "Heures/mois",
      sortable: true,
      render: (r) => <span className="text-sm text-foreground">{r.heuresMois}h</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); setLocation(`/admin/teachers/${r.id}`); }}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
          >
            <Eye size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
            <Pencil size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Utilisateurs" }, { label: "Enseignants" }]}
        title="Enseignants"
        subtitle={`${ENSEIGNANTS.length} enseignants · ${permanents} permanents · ${vacataires} vacataires`}
        actions={
          <button
            onClick={() => { form.reset(); setShowModal(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus size={15} /> Ajouter un Enseignant
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Users} label="Total Enseignants" value={ENSEIGNANTS.length} accentColor="#4f46e5" />
        <KPICard icon={Users} label="Permanents" value={permanents} accentColor="#10b981" />
        <KPICard icon={Users} label="Vacataires" value={vacataires} accentColor="#f59e0b" />
      </div>
      <DataTable
        columns={columns}
        data={ENSEIGNANTS as unknown as Record<string, unknown>[]}
        searchable
        searchPlaceholder="Rechercher un enseignant..."
        onRowClick={(r) => setLocation(`/admin/teachers/${(r as unknown as Enseignant).id}`)}
      />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title="Ajouter un enseignant" subtitle="Renseignez les informations du nouvel enseignant" size="lg">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Prénom *</label>
              <input {...form.register("prenom")} placeholder="ex: Cheikh" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.prenom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.prenom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom *</label>
              <input {...form.register("nom")} placeholder="ex: FALL" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase" />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Email *</label>
              <input {...form.register("email")} type="email" placeholder="ex: cheikh.fall@univ.sn" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.email && <p className="text-xs text-red-500 mt-1">{form.formState.errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Téléphone *</label>
              <input {...form.register("telephone")} placeholder="ex: 77 123 45 67" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.telephone && <p className="text-xs text-red-500 mt-1">{form.formState.errors.telephone.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Spécialité *</label>
              <input {...form.register("specialite")} placeholder="ex: Informatique, Mathématiques..." className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.specialite && <p className="text-xs text-red-500 mt-1">{form.formState.errors.specialite.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Grade *</label>
              <select {...form.register("grade")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="Permanent">Permanent</option>
                <option value="Vacataire">Vacataire</option>
                <option value="Contractuel">Contractuel</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Taux horaire (FCFA) *</label>
              <input {...form.register("tauxHoraire")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.tauxHoraire && <p className="text-xs text-red-500 mt-1">{form.formState.errors.tauxHoraire.message}</p>}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> Ajouter l'enseignant
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
