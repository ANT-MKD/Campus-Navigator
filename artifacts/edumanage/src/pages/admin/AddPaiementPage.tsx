import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Check, Search, CreditCard, ClipboardCheck } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { ETUDIANTS } from "@/data/mockData";
import { formatCFA } from "@/lib/utils";
import { cn } from "@/lib/utils";

const MOYENS = [
  { key: "Wave", label: "Wave", color: "#2563eb", bg: "#eff6ff" },
  { key: "OrangeMoney", label: "Orange Money", color: "#ea580c", bg: "#fff7ed" },
  { key: "FreeMoney", label: "Free Money", color: "#dc2626", bg: "#fef2f2" },
  { key: "Virement", label: "Virement", color: "#4f46e5", bg: "#eef2ff" },
  { key: "Especes", label: "Espèces", color: "#16a34a", bg: "#f0fdf4" },
  { key: "Cheque", label: "Chèque", color: "#64748b", bg: "#f8fafc" },
];

const STEP_LABELS = ["Sélectionner l'étudiant", "Détails du paiement", "Confirmation"];

export default function AddPaiementPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<typeof ETUDIANTS[0] | null>(null);
  const [selectedMoyen, setSelectedMoyen] = useState("Wave");
  const [rubrique, setRubrique] = useState("Scolarité S2");
  const [montant, setMontant] = useState("");
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredStudents = searchQuery.length > 1
    ? ETUDIANTS.filter((e) =>
        `${e.prenom} ${e.nom}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.matricule.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setLocation("/admin/paiements"), 1500);
  };

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Finances" }, { label: "Paiements", href: "/admin/paiements" }, { label: "Enregistrer" }]}
        title="Enregistrer un Paiement"
        actions={
          <button onClick={() => setLocation("/admin/paiements")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />

      {/* Step indicator */}
      <div className="flex items-center justify-center mb-8">
        {STEP_LABELS.map((label, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                step === i + 1 ? "bg-primary text-white shadow-lg shadow-primary/30" :
                step > i + 1 ? "bg-emerald-500 text-white" : "bg-muted text-muted-foreground"
              )}>
                {step > i + 1 ? <Check size={14} /> : i + 1}
              </div>
              <span className={cn("text-xs font-medium mt-1.5 whitespace-nowrap max-w-24 text-center", step === i + 1 ? "text-primary" : "text-muted-foreground")}>
                {label}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div className={cn("h-0.5 w-14 mx-2 mb-5 rounded-full transition-all", step > i + 1 ? "bg-emerald-500" : "bg-muted")} />
            )}
          </div>
        ))}
      </div>

      <div className="max-w-xl mx-auto">
        {/* Step 1: Student search */}
        {step === 1 && (
          <div className="bg-card border border-border rounded-2xl p-6" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="font-bold text-foreground text-lg mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Rechercher l'étudiant</h3>
            <div className="relative mb-4">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                autoFocus
                type="search"
                placeholder="Nom, prénom ou matricule..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                data-testid="search-student"
              />
            </div>
            {filteredStudents.map((stu) => (
              <div
                key={stu.id}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all mb-2",
                  selectedStudent?.id === stu.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                )}
                onClick={() => setSelectedStudent(stu)}
                data-testid={`student-option-${stu.id}`}
              >
                <UserAvatar name={`${stu.prenom} ${stu.nom}`} size="sm" />
                <div className="flex-1">
                  <div className="font-medium text-foreground text-sm">{stu.prenom} {stu.nom}</div>
                  <div className="text-xs text-muted-foreground font-mono" style={{ fontFamily: "JetBrains Mono, monospace" }}>{stu.matricule}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-foreground">{stu.classe}</div>
                  {stu.soldeDu > 0 && <div className="text-xs text-red-500">Doit {formatCFA(stu.soldeDu)}</div>}
                </div>
              </div>
            ))}
            {searchQuery.length > 1 && filteredStudents.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">Aucun étudiant trouvé</p>
            )}
            <button
              onClick={() => selectedStudent && setStep(2)}
              disabled={!selectedStudent}
              className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 disabled:opacity-40 transition-colors mt-4 flex items-center justify-center gap-2"
              data-testid="btn-next-step1"
            >
              Suivant <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Step 2: Payment details */}
        {step === 2 && selectedStudent && (
          <div className="bg-card border border-border rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--shadow-sm)" }}>
            {/* Selected student */}
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl border border-border">
              <UserAvatar name={`${selectedStudent.prenom} ${selectedStudent.nom}`} size="sm" />
              <div>
                <div className="font-semibold text-foreground text-sm">{selectedStudent.prenom} {selectedStudent.nom}</div>
                <div className="text-xs text-muted-foreground">{selectedStudent.classe} · Solde dû : <span className="text-red-500 font-medium">{formatCFA(selectedStudent.soldeDu)}</span></div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Rubrique *</label>
              <select value={rubrique} onChange={(e) => setRubrique(e.target.value)} className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                {["Frais d'inscription", "Scolarité S1", "Scolarité S2", "Scolarité complète", "Frais divers"].map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Montant (FCFA) *</label>
              <input
                type="number"
                value={montant}
                onChange={(e) => setMontant(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono"
                data-testid="input-montant"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-3">Moyen de paiement *</label>
              <div className="grid grid-cols-3 gap-2">
                {MOYENS.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setSelectedMoyen(m.key)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-xs font-semibold",
                      selectedMoyen === m.key ? "border-current" : "border-border hover:border-muted-foreground"
                    )}
                    style={selectedMoyen === m.key ? { background: m.bg, color: m.color, borderColor: m.color } : {}}
                    data-testid={`moyen-${m.key}`}
                  >
                    <div className="w-5 h-5 rounded-full" style={{ background: m.color }} />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {["Wave", "OrangeMoney", "FreeMoney", "Virement"].includes(selectedMoyen) && (
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Référence transaction</label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="ex: WAVE-2026-XXXXXX"
                  className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono"
                />
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex items-center gap-2 flex-1 justify-center py-3 border border-border rounded-xl font-medium hover:bg-muted transition-colors">
                <ArrowLeft size={16} /> Retour
              </button>
              <button
                onClick={() => montant && setStep(3)}
                disabled={!montant}
                className="flex items-center gap-2 flex-1 justify-center py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 disabled:opacity-40 transition-colors"
              >
                Confirmer <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && selectedStudent && (
          <div className="bg-card border border-border rounded-2xl p-6" style={{ boxShadow: "var(--shadow-sm)" }}>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check size={28} className="text-emerald-600" />
                </div>
                <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>Paiement enregistré</h3>
                <p className="text-sm text-muted-foreground mt-1">Redirection en cours...</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ClipboardCheck size={24} className="text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>Confirmation du paiement</h3>
                </div>
                <div className="bg-muted/30 rounded-xl border border-border p-4 space-y-3 mb-6">
                  {[
                    { label: "Étudiant", value: `${selectedStudent.prenom} ${selectedStudent.nom}` },
                    { label: "Matricule", value: selectedStudent.matricule, mono: true },
                    { label: "Rubrique", value: rubrique },
                    { label: "Montant", value: formatCFA(parseInt(montant || "0")), bold: true, primary: true },
                    { label: "Moyen", value: MOYENS.find((m) => m.key === selectedMoyen)?.label },
                    ...(reference ? [{ label: "Référence", value: reference, mono: true }] : []),
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between text-sm border-b border-border last:border-0 pb-2 last:pb-0">
                      <span className="text-muted-foreground">{row.label}</span>
                      <span className={cn("font-medium text-foreground", row.mono && "font-mono text-xs", row.primary && "text-primary font-bold text-base")} style={row.mono ? { fontFamily: "JetBrains Mono, monospace" } : {}}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="flex items-center gap-2 flex-1 justify-center py-3 border border-border rounded-xl font-medium hover:bg-muted transition-colors">
                    <ArrowLeft size={16} /> Retour
                  </button>
                  <button onClick={handleSubmit} className="flex items-center gap-2 flex-1 justify-center py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors">
                    <Check size={16} /> Valider et Générer Reçu
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
