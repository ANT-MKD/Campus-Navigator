import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, Building2, Wifi, Monitor, Wind, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { FormModal } from "@/components/admin/FormModal";
import { SALLES } from "@/data/mockData";

type Salle = typeof SALLES[0];

const EQUIP_ICONS: Record<string, React.ElementType> = { Wifi: Wifi, Projecteur: Monitor, Climatisation: Wind, Ordinateurs: Monitor };
const TYPES_SALLE = ["Amphithéâtre", "Salle de cours", "Laboratoire", "Salle TD", "Bibliothèque"];
const EQUIPEMENTS_LISTE = ["Wifi", "Projecteur", "Climatisation", "Ordinateurs", "Tableau", "Sonorisation"];
const BATIMENTS = ["Bloc A", "Bloc B", "Bloc C", "Bloc D"];

const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  type: z.string().min(1, "Type requis"),
  capacite: z.coerce.number().min(1, "Capacité requise"),
  batiment: z.string().min(1, "Bâtiment requis"),
  statut: z.enum(["actif", "en_maintenance", "inactif"]),
  equipements: z.array(z.string()),
});
type FormData = z.infer<typeof schema>;

export default function SallesPage() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Salle | null>(null);
  const [selectedEquip, setSelectedEquip] = useState<string[]>([]);

  const totalCapacite = SALLES.reduce((sum, s) => sum + s.capacite, 0);
  const actives = SALLES.filter((s) => s.statut === "actif").length;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", type: "Salle de cours", capacite: 40, batiment: "Bloc A", statut: "actif", equipements: [] },
  });

  const openNew = () => {
    form.reset({ nom: "", type: "Salle de cours", capacite: 40, batiment: "Bloc A", statut: "actif", equipements: [] });
    setSelectedEquip([]); setEditItem(null); setShowModal(true);
  };
  const openEdit = (item: Salle) => {
    form.reset({ nom: item.nom, type: item.type, capacite: item.capacite, batiment: item.batiment, statut: item.statut as FormData["statut"], equipements: item.equipements });
    setSelectedEquip(item.equipements); setEditItem(item); setShowModal(true);
  };
  const toggleEquip = (eq: string) => {
    const next = selectedEquip.includes(eq) ? selectedEquip.filter((e) => e !== eq) : [...selectedEquip, eq];
    setSelectedEquip(next);
    form.setValue("equipements", next);
  };

  const onSubmit = (data: FormData) => { console.log("Salle saved:", { ...data, equipements: selectedEquip }); setShowModal(false); };

  const columns: Column<Salle>[] = [
    { key: "nom", header: "Salle", sortable: true, render: (r) => <span className="font-semibold text-foreground">{r.nom}</span> },
    { key: "type", header: "Type", render: (r) => <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">{r.type}</span> },
    { key: "capacite", header: "Capacité", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.capacite} places</span> },
    { key: "batiment", header: "Bâtiment", render: (r) => <span className="text-sm text-muted-foreground">{r.batiment}</span> },
    {
      key: "equipements",
      header: "Équipements",
      render: (r) => (
        <div className="flex items-center gap-1.5">
          {r.equipements.map((eq) => {
            const Icon = EQUIP_ICONS[eq] || Building2;
            return (
              <span key={eq} className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 bg-muted text-muted-foreground rounded-full" title={eq}>
                <Icon size={10} /> {eq}
              </span>
            );
          })}
        </div>
      ),
    },
    { key: "statut", header: "Statut", render: (r) => <StatusBadge status={r.statut} /> },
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
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Salles" }]}
        title="Salles & Amphithéâtres"
        subtitle={`${SALLES.length} salles · ${totalCapacite} places au total`}
        actions={
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Nouvelle Salle
          </button>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <KPICard icon={Building2} label="Total Salles" value={SALLES.length} accentColor="#4f46e5" />
        <KPICard icon={Building2} label="Disponibles" value={actives} accentColor="#10b981" />
        <KPICard icon={Building2} label="Capacité totale" value={totalCapacite} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={SALLES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher une salle..." />

      <FormModal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Modifier la salle" : "Nouvelle salle"} subtitle="Renseignez les informations de la salle">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Nom de la salle *</label>
              <input {...form.register("nom")} placeholder="ex: Amphi C" className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.nom && <p className="text-xs text-red-500 mt-1">{form.formState.errors.nom.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Type *</label>
              <select {...form.register("type")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                {TYPES_SALLE.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Capacité (places) *</label>
              <input {...form.register("capacite")} type="number" min={1} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
              {form.formState.errors.capacite && <p className="text-xs text-red-500 mt-1">{form.formState.errors.capacite.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Bâtiment *</label>
              <select {...form.register("batiment")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                {BATIMENTS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Statut *</label>
              <select {...form.register("statut")} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="actif">Disponible</option>
                <option value="en_maintenance">En maintenance</option>
                <option value="inactif">Inactif</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-2">Équipements</label>
              <div className="flex flex-wrap gap-2">
                {EQUIPEMENTS_LISTE.map((eq) => {
                  const Icon = EQUIP_ICONS[eq] || Building2;
                  const active = selectedEquip.includes(eq);
                  return (
                    <button key={eq} type="button" onClick={() => toggleEquip(eq)}
                      className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border-2 transition-all ${active ? "bg-primary/10 border-primary text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                      <Icon size={12} /> {eq}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <Save size={14} /> {editItem ? "Enregistrer" : "Créer la salle"}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Annuler</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
