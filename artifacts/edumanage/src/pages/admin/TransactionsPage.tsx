import { useLocation } from "wouter";
import { Plus, Download, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { TRANSACTIONS } from "@/data/mockData";
import { formatCFA, formatShortDate } from "@/lib/utils";

type Transaction = typeof TRANSACTIONS[0];

const MOYEN_STYLES: Record<string, { bg: string; text: string }> = {
  Wave: { bg: "#eff6ff", text: "#2563eb" },
  OrangeMoney: { bg: "#fff7ed", text: "#ea580c" },
  Virement: { bg: "#eef2ff", text: "#4f46e5" },
  Especes: { bg: "#f0fdf4", text: "#16a34a" },
};

const CATEGORIE_STYLES: Record<string, string> = {
  Scolarité: "#4f46e5",
  Fournitures: "#f59e0b",
  Entretien: "#8b5cf6",
  Salaires: "#10b981",
};

export default function TransactionsPage() {
  const [, setLocation] = useLocation();

  const recettes = TRANSACTIONS.filter((t) => t.type === "Recette").reduce((sum, t) => sum + t.montant, 0);
  const depenses = TRANSACTIONS.filter((t) => t.type === "Dépense").reduce((sum, t) => sum + t.montant, 0);
  const solde = recettes - depenses;
  const marge = Math.round((solde / recettes) * 100);

  const columns: Column<Transaction>[] = [
    { key: "date", header: "Date", sortable: true, render: (r) => <span className="text-xs text-muted-foreground">{formatShortDate(r.date)}</span> },
    {
      key: "type",
      header: "Type",
      render: (r) => (
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${r.type === "Recette" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"}`}>
          {r.type}
        </span>
      ),
    },
    {
      key: "categorie",
      header: "Catégorie",
      render: (r) => {
        const color = CATEGORIE_STYLES[r.categorie] ?? "#64748b";
        return (
          <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ background: `${color}15`, color }}>
            {r.categorie}
          </span>
        );
      },
    },
    { key: "beneficiaire", header: "Bénéficiaire", render: (r) => <span className="text-sm text-foreground">{r.beneficiaire}</span> },
    { key: "libelle", header: "Libellé", render: (r) => <span className="text-sm text-muted-foreground">{r.libelle}</span> },
    {
      key: "montant",
      header: "Montant",
      sortable: true,
      render: (r) => (
        <span className={`font-bold text-sm ${r.type === "Recette" ? "text-emerald-600" : "text-red-500"}`}>
          {r.type === "Recette" ? "+" : "−"}{formatCFA(r.montant)}
        </span>
      ),
    },
    {
      key: "moyen",
      header: "Moyen",
      render: (r) => {
        const s = MOYEN_STYLES[r.moyen] ?? { bg: "#f1f5f9", text: "#64748b" };
        return (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: s.bg, color: s.text }}>
            {r.moyen}
          </span>
        );
      },
    },
    {
      key: "reference",
      header: "Référence",
      render: (r) => <span className="text-[10px] font-mono text-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace" }}>{r.reference}</span>,
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Finances" }, { label: "Journal des Transactions" }]}
        title="Journal des Transactions"
        subtitle={`${TRANSACTIONS.length} opérations enregistrées`}
        actions={
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl text-xs font-medium hover:bg-red-50 dark:hover:bg-red-950 transition-colors">
              <Download size={13} /> PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-medium hover:bg-emerald-50 dark:hover:bg-emerald-950 transition-colors">
              <Download size={13} /> Excel
            </button>
            <button
              onClick={() => setLocation("/admin/transactions/new")}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Plus size={15} /> Nouvelle Transaction
            </button>
          </div>
        }
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard icon={TrendingUp} label="Recettes" value={formatCFA(recettes)} accentColor="#10b981" />
        <KPICard icon={TrendingDown} label="Dépenses" value={formatCFA(depenses)} accentColor="#ef4444" />
        <KPICard icon={DollarSign} label="Solde net" value={formatCFA(solde)} accentColor="#4f46e5" />
        <KPICard icon={TrendingUp} label="Marge" value={`${marge}%`} accentColor="#f59e0b" />
      </div>
      <DataTable columns={columns} data={TRANSACTIONS as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher dans le journal..." />
    </div>
  );
}
