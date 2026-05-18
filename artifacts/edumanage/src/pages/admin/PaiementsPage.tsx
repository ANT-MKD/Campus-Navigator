import { useState } from "react";
import { useLocation } from "wouter";
import { Plus, Eye, Download, TrendingUp, AlertTriangle, CreditCard } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { KPICard } from "@/components/admin/KPICard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { PAIEMENTS, ETUDIANTS } from "@/data/mockData";
import { formatCFA, formatShortDate } from "@/lib/utils";

type Paiement = typeof PAIEMENTS[0];

const MOYEN_STYLES: Record<string, { label: string; bg: string; text: string }> = {
  Wave: { label: "Wave", bg: "#eff6ff", text: "#2563eb" },
  OrangeMoney: { label: "Orange Money", bg: "#fff7ed", text: "#ea580c" },
  Especes: { label: "Espèces", bg: "#f0fdf4", text: "#16a34a" },
  Virement: { label: "Virement", bg: "#eef2ff", text: "#4f46e5" },
  Cheque: { label: "Chèque", bg: "#f8fafc", text: "#64748b" },
};

export default function PaiementsPage() {
  const [, setLocation] = useLocation();

  const totalMois = PAIEMENTS.reduce((sum, p) => sum + p.montant, 0);
  const impayés = ETUDIANTS.filter((e) => e.soldeDu > 0).length;
  const tauxRecouvrement = Math.round((ETUDIANTS.filter((e) => e.soldeDu === 0).length / ETUDIANTS.length) * 100);

  const columns: Column<Paiement>[] = [
    { key: "date", header: "Date", sortable: true, render: (r) => <span className="text-xs text-muted-foreground">{formatShortDate(r.date)}</span> },
    {
      key: "etudiant",
      header: "Étudiant",
      render: (r) => (
        <div className="flex items-center gap-2">
          <UserAvatar name={r.etudiant} size="xs" />
          <div>
            <div className="text-sm font-medium text-foreground">{r.etudiant}</div>
            <div className="text-[10px] text-muted-foreground">{r.classe}</div>
          </div>
        </div>
      ),
    },
    { key: "rubrique", header: "Rubrique", render: (r) => <span className="text-sm text-foreground">{r.rubrique}</span> },
    {
      key: "montant",
      header: "Montant",
      sortable: true,
      render: (r) => <span className="font-bold text-foreground">{formatCFA(r.montant)}</span>,
    },
    {
      key: "moyen",
      header: "Moyen",
      render: (r) => {
        const s = MOYEN_STYLES[r.moyen] ?? { label: r.moyen, bg: "#f1f5f9", text: "#64748b" };
        return (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: s.bg, color: s.text }}>
            {s.label}
          </span>
        );
      },
    },
    {
      key: "reference",
      header: "Référence",
      render: (r) => <span className="text-xs font-mono text-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace" }}>{r.reference || "—"}</span>,
    },
    {
      key: "soldeRestant",
      header: "Solde restant",
      sortable: true,
      render: (r) => (
        <span className={r.soldeRestant > 0 ? "text-red-500 font-semibold text-sm" : "text-emerald-600 text-sm"}>
          {r.soldeRestant > 0 ? formatCFA(r.soldeRestant) : "Soldé"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (r) => (
        <button className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
          <Eye size={14} />
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Finances" }, { label: "Paiements Étudiants" }]}
        title="Paiements Étudiants"
        subtitle={`${PAIEMENTS.length} paiements enregistrés cette année`}
        actions={
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-xl text-xs hover:bg-muted transition-colors text-muted-foreground">
              <Download size={13} /> Exporter
            </button>
            <button
              onClick={() => setLocation("/admin/paiements/new")}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
              data-testid="btn-new-paiement"
            >
              <Plus size={15} /> Enregistrer Paiement
            </button>
          </div>
        }
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard icon={TrendingUp} label="Total collecté" value={formatCFA(totalMois)} accentColor="#10b981" />
        <KPICard icon={CreditCard} label="Nb paiements" value={PAIEMENTS.length} accentColor="#4f46e5" />
        <KPICard icon={AlertTriangle} label="Étudiants impayés" value={impayés} accentColor="#ef4444" />
        <KPICard icon={TrendingUp} label="Taux recouvrement" value={`${tauxRecouvrement}%`} trend="+6% vs mois dernier" trendDirection="up" accentColor="#f59e0b" />
      </div>
      <DataTable
        columns={columns}
        data={PAIEMENTS as unknown as Record<string, unknown>[]}
        searchable
        searchPlaceholder="Rechercher un étudiant ou une référence..."
        pageSize={10}
      />
    </div>
  );
}
