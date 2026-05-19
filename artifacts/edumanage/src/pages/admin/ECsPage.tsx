import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, FileText, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { FormModal } from "@/components/admin/FormModal";
import { ECS, UES, ENSEIGNANTS } from "@/data/mockData";

type EC = typeof ECS[0];

const schema = z.object({
  code: z.string().min(2, "Code requis"),
  libelle: z.string().min(3, "Libellé requis"),
  ueId: z.string().min(1, "UE parente requise"),
  coeff: z.coerce.number().min(1, "Coefficient requis"),
  credits: z.coerce.number().min(1, "Crédits requis"),
  volCm: z.coerce.number().min(0),
  volTd: z.coerce.number().min(0),
  responsableId: z.string().min(1, "Responsable requis"),
});
type FormData = z.infer<typeof schema>;

export default function ECsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<EC | null>(null);

  const totalVolCm = ECS.reduce((sum, e) => sum + e.volCm, 0);
  const totalVolTd = ECS.reduce((sum, e) => sum + e.volTd, 0);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { code: "", libelle: "", ueId: "", coeff: 2, credits: 2, volCm: 30, volTd: 15, responsableId: "" },
  });

  const openNew = () => { form.reset({ code: "", libelle: "", ueId: "", coeff: 2, credits: 2, volCm: 30, volTd: 15, responsableId: "" }); setEditItem(null); setShowModal(true); };
  const openEdit = (item: EC) => {
    form.reset({ code: item.code, libelle: item.libelle, ueId: item.ueId, coeff: item.coeff, credits: item.credits, volCm: item.volCm, volTd: item.volTd, responsableId: "" });
    setEditItem(item); setShowModal(true);
  };
  const onSubmit = (data: FormData) => { console.log("EC saved:", data); setShowModal(false); };

  const columns: Column<EC>[] = [
    { key: "code", header: "Code", render: (r) => <span className="font-mono text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-lg" style={{ fontFamily: "JetBrains Mono, monospace" }}>{r.code}</span> },
    { key: "libelle", header: "Libellé", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.libelle}</span> },
    { key: "ue", header: "UE Parente", render: (r) => <span className="text-xs text-muted-foreground font-mono">{r.ue}</span> },
    { key: "coeff", header: "Coeff.", sortable: true, render: (r) => <span className="font-bold text-foreground">{r.coeff}</span> },
    { key: "credits", header: "Crédits", render: (r) => <span className="font-medium">{r.credits}</span> },
    { key: "volCm", header: "Vol. CM", render: (r) => <span className="text-sm text-muted-foreground">{r.volCm}h</span> },
    { key: "volTd", header: "Vol. TD", render: (r) => <span className="text-sm text-muted-foreground">{r.volTd}h</span> },
    {
      key: "responsable",
      header: "Responsable",
      render: (r) => (
        <div className="flex items-center gap-2">
          <UserAvatar name={r.responsable} size="xs" />
          <span className="text-sm text-foreground">{r.responsable}</span>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-muted-foreground hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Éléments Constitutifs" }]}
        title="Éléments Constitutifs (EC)"
        subtitle={`${ECS.length} EC · ${totalVolCm}h CM · ${totalVolTd}h TD au total`}
        actions={
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvel EC
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={FileText} label="Total EC" value={ECS.length} accentColor="#4f46e5" />
        <KPICard icon={FileText} label="Volume CM total" value={`${totalVolCm}h`} accentColor="#10b981" />
        <KPICard icon={FileText} label="Volume TD total" value={`${totalVolTd}h`} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={ECS as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher un EC..." />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier l'EC" : "Nouvel Élément Constitutif"} subtitle="Configurez l'EC, son coefficient et les volumes horaires" size="lg">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Code *</label>
              <input {...form.register("code")} placeholder="ex: EC-INFO1011" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase font-mono" />
              {form.formState.errors.code && <p className="text-xs text-red-500 mt-1">{form.formState.errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">UE Parente *</label>
              <select {...form.register("ueId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner une UE</option>
                {UES.map((u) => <option key={u.id} value={u.id}>{u.code} — {u.libelle}</option>)}
              </select>
              {form.formState.errors.ueId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.ueId.message}</p>}
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Libellé *</label>
              <input {...form.register("libelle")} placeholder="ex: Architecture des Ordinateurs" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.libelle && <p className="text-xs text-red-500 mt-1">{form.formState.errors.libelle.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Coefficient *</label>
              <input {...form.register("coeff")} type="number" min={1} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Crédits *</label>
              <input {...form.register("credits")} type="number" min={1} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Volume CM (heures)</label>
              <input {...form.register("volCm")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Volume TD (heures)</label>
              <input {...form.register("volTd")} type="number" min={0} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Enseignant responsable *</label>
              <select {...form.register("responsableId")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">Sélectionner un enseignant</option>
                {ENSEIGNANTS.map((e) => <option key={e.id} value={e.id}>{e.prenom} {e.nom} — {e.specialite}</option>)}
              </select>
              {form.formState.errors.responsableId && <p className="text-xs text-red-500 mt-1">{form.formState.errors.responsableId.message}</p>}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer l'EC"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
