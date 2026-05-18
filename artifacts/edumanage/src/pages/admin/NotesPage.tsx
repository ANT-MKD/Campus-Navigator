import { useState } from "react";
import { Save, Upload, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { FILIERES, CLASSES, ECS, ETUDIANTS } from "@/data/mockData";
import { cn } from "@/lib/utils";

type NoteEntry = { etudiantId: string; note: string };

export default function NotesPage() {
  const [selectedFiliere, setSelectedFiliere] = useState("");
  const [selectedClasse, setSelectedClasse] = useState("");
  const [selectedEc, setSelectedEc] = useState("");
  const [selectedType, setSelectedType] = useState("CC");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const filteredClasses = CLASSES.filter((c) => !selectedFiliere || c.filiereId === selectedFiliere);
  const classeStudents = ETUDIANTS.filter((e) => e.classeId === selectedClasse);
  const canShowTable = selectedClasse && selectedEc && selectedType;

  const handleSave = (publish: boolean) => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Évaluations" }, { label: "Saisie des Notes" }]}
        title="Saisie des Notes"
        subtitle="Saisissez les notes par EC et par type d'évaluation"
      />

      {/* Filters */}
      <div className="bg-card border border-border rounded-xl p-5 mb-5" style={{ boxShadow: "var(--shadow-sm)" }}>
        <h3 className="font-semibold text-foreground mb-4 text-sm">Sélectionner la promotion</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Filière</label>
            <select
              value={selectedFiliere}
              onChange={(e) => { setSelectedFiliere(e.target.value); setSelectedClasse(""); }}
              className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              data-testid="select-filiere"
            >
              <option value="">Toutes</option>
              {FILIERES.map((f) => <option key={f.id} value={f.id}>{f.code} – {f.nom}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Classe *</label>
            <select
              value={selectedClasse}
              onChange={(e) => setSelectedClasse(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              data-testid="select-classe"
            >
              <option value="">Sélectionner</option>
              {filteredClasses.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">EC / Module *</label>
            <select
              value={selectedEc}
              onChange={(e) => setSelectedEc(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              data-testid="select-ec"
            >
              <option value="">Sélectionner</option>
              {ECS.map((e) => <option key={e.id} value={e.id}>{e.libelle}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Type d'évaluation *</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              data-testid="select-type"
            >
              {["CC", "EF", "Projet", "Rattrapage"].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Notes table */}
      {!canShowTable ? (
        <div className="flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl text-center" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3">
            <Save size={24} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-1">Sélectionnez les filtres</h3>
          <p className="text-sm text-muted-foreground">Choisissez une classe, un EC et un type d'évaluation pour saisir les notes</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
                Saisie — {ECS.find((e) => e.id === selectedEc)?.libelle} ({selectedType})
              </h3>
              <p className="text-xs text-muted-foreground">{classeStudents.length} étudiants</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-xl text-xs font-medium text-muted-foreground hover:bg-muted transition-colors">
                <Upload size={13} /> Importer CSV
              </button>
              {saved && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                  <CheckCircle size={14} /> Enregistré
                </div>
              )}
            </div>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">#</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Matricule</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Étudiant</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Note /20</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Statut</th>
              </tr>
            </thead>
            <tbody>
              {classeStudents.map((etu, i) => {
                const noteVal = parseFloat(notes[etu.id] ?? "");
                const isAdmis = !isNaN(noteVal) && noteVal >= 10;
                const isAjourne = !isNaN(noteVal) && noteVal < 10;
                return (
                  <tr
                    key={etu.id}
                    className={cn(
                      "border-b border-border last:border-0 transition-colors",
                      isAjourne && "bg-red-50/50 dark:bg-red-950/20"
                    )}
                  >
                    <td className="px-4 py-3 text-muted-foreground text-xs">{i + 1}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                        {etu.matricule}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-foreground">{etu.prenom} {etu.nom}</td>
                    <td className="px-4 py-3 text-center">
                      <input
                        type="number"
                        min={0}
                        max={20}
                        step={0.25}
                        value={notes[etu.id] ?? ""}
                        onChange={(e) => setNotes((prev) => ({ ...prev, [etu.id]: e.target.value }))}
                        className={cn(
                          "w-20 text-center px-2 py-1.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background",
                          isAdmis ? "border-emerald-300" : isAjourne ? "border-red-300" : "border-border"
                        )}
                        placeholder="—"
                        data-testid={`note-input-${etu.id}`}
                      />
                    </td>
                    <td className="px-4 py-3 text-center">
                      {!isNaN(noteVal) && (
                        <span className={cn(
                          "text-xs font-semibold px-2.5 py-1 rounded-full",
                          isAdmis ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-300"
                        )}>
                          {isAdmis ? "Admis" : "Ajourné"}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="flex gap-3 px-5 py-4 border-t border-border">
            <button
              onClick={() => handleSave(false)}
              className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors"
              data-testid="btn-save-draft"
            >
              <Save size={14} /> Enregistrer brouillon
            </button>
            <button
              onClick={() => handleSave(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
              data-testid="btn-publish"
            >
              <CheckCircle size={14} /> Publier directement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
