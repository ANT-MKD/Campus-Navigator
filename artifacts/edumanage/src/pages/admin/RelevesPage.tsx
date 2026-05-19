import { useState } from "react";
import { Eye, Download, Send, FileText } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable, Column } from "@/components/admin/DataTable";
import { ETUDIANTS } from "@/data/mockData";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ReleverEntry {
  id: string;
  etudiant: string;
  classe: string;
  semestre: string;
  statut: "genere" | "envoye" | "en_attente";
  dateGeneration: string;
}

const RELEVES: ReleverEntry[] = ETUDIANTS.slice(0, 8).map((e, i) => ({
  id: `rel-${i + 1}`,
  etudiant: `${e.prenom} ${e.nom}`,
  classe: e.classe,
  semestre: "S1 2025-2026",
  statut: i < 3 ? "envoye" : i < 6 ? "genere" : "en_attente",
  dateGeneration: i < 6 ? "2026-01-20" : "",
}));

const STATUT_LABELS: Record<string, { label: string; class: string }> = {
  envoye: { label: "Envoyé", class: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  genere: { label: "Généré", class: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300" },
  en_attente: { label: "En attente", class: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300" },
};

export default function RelevesPage() {
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleGenerateAll = () => {
    setGenerating(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setGenerating(false);
          return 100;
        }
        return p + 10;
      });
    }, 200);
  };

  const columns: Column<ReleverEntry>[] = [
    { key: "etudiant", header: "Étudiant", sortable: true, render: (r) => <span className="font-medium text-foreground">{r.etudiant}</span> },
    { key: "classe", header: "Classe", render: (r) => <span className="text-xs font-semibold px-2 py-0.5 bg-muted rounded-lg">{r.classe}</span> },
    { key: "semestre", header: "Semestre", render: (r) => <span className="text-sm text-muted-foreground">{r.semestre}</span> },
    {
      key: "statut",
      header: "Statut",
      render: (r) => {
        const s = STATUT_LABELS[r.statut];
        return <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full", s.class)}>{s.label}</span>;
      },
    },
    {
      key: "dateGeneration",
      header: "Date génération",
      render: (r) => <span className="text-xs text-muted-foreground">{r.dateGeneration ? formatDate(r.dateGeneration) : "—"}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); setPreviewOpen(true); }} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors" title="Aperçu">
            <Eye size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors" title="Télécharger PDF">
            <Download size={14} />
          </button>
          <button onClick={(e) => e.stopPropagation()} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-emerald-500 transition-colors" title="Envoyer par email">
            <Send size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Évaluations" }, { label: "Relevés & Bulletins" }]}
        title="Relevés & Bulletins"
        subtitle="Génération et envoi des relevés de notes officiels"
        actions={
          <button onClick={handleGenerateAll} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <FileText size={14} /> Générer pour toute la promotion
          </button>
        }
      />

      {generating && (
        <div className="bg-card border border-border rounded-xl p-5 mb-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Génération en cours...</span>
            <span className="text-sm font-bold text-primary">{progress}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <DataTable columns={columns as unknown as Column<Record<string, unknown>>[]} data={RELEVES as unknown as Record<string, unknown>[]} searchable searchPlaceholder="Rechercher un étudiant..." />

      {/* Preview modal */}
      {previewOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setPreviewOpen(false)}>
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* A4 simulation */}
            <div className="p-8 font-serif">
              <div className="text-center border-b border-gray-200 pb-6 mb-6">
                <div className="text-xs font-bold text-[#4f46e5] mb-1">EDUMANAGE INSTITUTE</div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">RELEVÉ DE NOTES OFFICIEL</h2>
                <div className="text-xs text-gray-500 mt-1">Année Académique 2025-2026 · Semestre 1</div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div>
                  <span className="text-xs text-gray-500">Étudiant :</span>
                  <div className="font-bold text-gray-900 dark:text-white">Moussa SY</div>
                </div>
                <div>
                  <span className="text-xs text-gray-500">Matricule :</span>
                  <div className="font-mono font-bold text-gray-900 dark:text-white">2025-LPIG-0001</div>
                </div>
                <div>
                  <span className="text-xs text-gray-500">Filière :</span>
                  <div className="font-bold text-gray-900 dark:text-white">LPIG</div>
                </div>
                <div>
                  <span className="text-xs text-gray-500">Classe :</span>
                  <div className="font-bold text-gray-900 dark:text-white">L1-INFO-A</div>
                </div>
              </div>
              <table className="w-full text-sm mb-6 border border-gray-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800">
                    <th className="text-left px-3 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400">UE / EC</th>
                    <th className="text-center px-3 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400">Note</th>
                    <th className="text-center px-3 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400">Crédits</th>
                    <th className="text-center px-3 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400">Résultat</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { libelle: "UE Fondements Informatique", note: 14.25, credits: 6, result: "VALIDÉ", isUE: true },
                    { libelle: "↳ Architecture des Ordinateurs", note: 13.5, credits: 2, result: "", isUE: false },
                    { libelle: "↳ Systèmes d'Exploitation", note: 15.0, credits: 4, result: "", isUE: false },
                    { libelle: "UE Algorithmique", note: 13.75, credits: 8, result: "VALIDÉ", isUE: true },
                    { libelle: "↳ Algorithmique I", note: 14.5, credits: 4, result: "", isUE: false },
                    { libelle: "↳ Programmation C", note: 13.0, credits: 4, result: "", isUE: false },
                  ].map((row, i) => (
                    <tr key={i} className={cn("border-b border-gray-100 dark:border-gray-700", row.isUE && "bg-indigo-50/50 dark:bg-indigo-950/20 font-semibold")}>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100 text-xs">{row.libelle}</td>
                      <td className="px-3 py-2 text-center text-xs font-bold" style={{ color: row.note >= 10 ? "#10b981" : "#ef4444" }}>{row.note || "—"}</td>
                      <td className="px-3 py-2 text-center text-xs text-gray-500">{row.credits || "—"}</td>
                      <td className="px-3 py-2 text-center">
                        {row.result && (
                          <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", row.result === "VALIDÉ" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500")}>
                            {row.result}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-gray-900 dark:bg-gray-100">
                    <td className="px-3 py-3 text-sm font-bold text-white dark:text-gray-900">MOYENNE GÉNÉRALE</td>
                    <td className="px-3 py-3 text-center text-sm font-bold text-white dark:text-gray-900">13.33</td>
                    <td className="px-3 py-3 text-center text-sm font-bold text-white dark:text-gray-900">30</td>
                    <td className="px-3 py-3 text-center text-sm font-bold text-emerald-400 dark:text-emerald-600">ASSEZ BIEN</td>
                  </tr>
                </tfoot>
              </table>
              <div className="grid grid-cols-2 gap-8 mt-8">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-8">Le Directeur Académique</div>
                  <div className="border-t border-gray-300 pt-2 text-xs text-gray-400">Signature & Cachet</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-8">Date de délivrance</div>
                  <div className="border-t border-gray-300 pt-2 text-xs text-gray-900 dark:text-white font-semibold">{formatDate(new Date())}</div>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-8 py-4 border-t border-border">
              <button onClick={() => setPreviewOpen(false)} className="px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Fermer</button>
              <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
                <Download size={14} /> Télécharger PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
