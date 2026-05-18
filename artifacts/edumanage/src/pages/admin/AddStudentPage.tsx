import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Check, User, GraduationCap, Phone, ClipboardCheck } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { FILIERES, CLASSES, NIVEAUX } from "@/data/mockData";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "État civil", icon: User },
  { id: 2, label: "Inscription", icon: GraduationCap },
  { id: 3, label: "Contacts", icon: Phone },
  { id: 4, label: "Confirmation", icon: ClipboardCheck },
];

const step1Schema = z.object({
  prenom: z.string().min(2, "Prénom requis"),
  nom: z.string().min(2, "Nom requis"),
  sexe: z.enum(["M", "F"]),
  dateNaissance: z.string().min(1, "Date requise"),
  lieuNaissance: z.string().min(2, "Lieu requis"),
  pays: z.string().min(2, "Pays requis"),
  nationalite: z.string().min(2, "Nationalité requise"),
  cni: z.string().optional(),
});

const step2Schema = z.object({
  filiereId: z.string().min(1, "Filière requise"),
  niveauId: z.string().min(1, "Niveau requis"),
  classeId: z.string().min(1, "Classe requise"),
  annee: z.string().min(1, "Année requise"),
});

const step3Schema = z.object({
  email: z.string().email("Email invalide"),
  telephone: z.string().optional(),
  adresse: z.string().optional(),
  nomTuteur: z.string().optional(),
  telTuteur: z.string().optional(),
  emailTuteur: z.string().optional(),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;

export default function AddStudentPage() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [step1Data, setStep1Data] = useState<Step1Data | null>(null);
  const [step2Data, setStep2Data] = useState<Step2Data | null>(null);

  const form1 = useForm<Step1Data>({ resolver: zodResolver(step1Schema), defaultValues: { sexe: "M" } });
  const form2 = useForm<Step2Data>({ resolver: zodResolver(step2Schema), defaultValues: { annee: "2025-2026" } });
  const form3 = useForm<Step3Data>({ resolver: zodResolver(step3Schema) });

  const selectedFiliere = form2.watch("filiereId");
  const filteredNiveaux = NIVEAUX.filter((n) => n.filiereId === selectedFiliere);
  const filteredClasses = CLASSES.filter((c) => c.filiereId === selectedFiliere);

  const generateMatricule = () => {
    const filiere = FILIERES.find((f) => f.id === selectedFiliere);
    return `2026-${filiere?.code ?? "XXX"}-${String(Math.floor(Math.random() * 99) + 100).padStart(4, "0")}`;
  };

  const handleStep1 = form1.handleSubmit((data) => { setStep1Data(data); setCurrentStep(2); });
  const handleStep2 = form2.handleSubmit((data) => { setStep2Data(data); setCurrentStep(3); });
  const handleStep3 = form3.handleSubmit(() => setCurrentStep(4));
  const handleSubmit = () => {
    console.log("Creating student:", { step1Data, step2Data });
    setLocation("/admin/students");
  };

  const InputField = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Étudiants", href: "/admin/students" }, { label: "Inscrire un étudiant" }]}
        title="Inscription d'un Étudiant"
        actions={
          <button onClick={() => setLocation("/admin/students")} className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">
            <ArrowLeft size={15} /> Retour
          </button>
        }
      />

      {/* Step indicator */}
      <div className="flex items-center justify-center mb-8">
        {STEPS.map((step, i) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                  currentStep === step.id ? "bg-primary text-white shadow-lg shadow-primary/30" :
                  currentStep > step.id ? "bg-emerald-500 text-white" :
                  "bg-muted text-muted-foreground"
                )}
              >
                {currentStep > step.id ? <Check size={16} /> : <step.icon size={16} />}
              </div>
              <span className={cn("text-xs font-medium mt-1.5 whitespace-nowrap", currentStep === step.id ? "text-primary" : "text-muted-foreground")}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn("h-0.5 w-16 mx-2 mb-4 rounded-full transition-all", currentStep > step.id + 1 || (currentStep > step.id) ? "bg-emerald-500" : "bg-muted")} />
            )}
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Step 1 */}
        {currentStep === 1 && (
          <form onSubmit={handleStep1} className="bg-card border border-border rounded-2xl p-6 space-y-4" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="font-bold text-foreground text-lg mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>État Civil</h3>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Prénom *" error={form1.formState.errors.prenom?.message}>
                <input {...form1.register("prenom")} className={inputClass} placeholder="Moussa" data-testid="input-prenom" />
              </InputField>
              <InputField label="Nom *" error={form1.formState.errors.nom?.message}>
                <input {...form1.register("nom")} className={inputClass + " uppercase"} placeholder="SY" data-testid="input-nom" />
              </InputField>
              <InputField label="Sexe *">
                <div className="flex gap-3">
                  {(["M", "F"] as const).map((s) => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" {...form1.register("sexe")} value={s} className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground">{s === "M" ? "Masculin" : "Féminin"}</span>
                    </label>
                  ))}
                </div>
              </InputField>
              <InputField label="Date de naissance *" error={form1.formState.errors.dateNaissance?.message}>
                <input {...form1.register("dateNaissance")} type="date" className={inputClass} data-testid="input-date-naissance" />
              </InputField>
              <InputField label="Lieu de naissance *" error={form1.formState.errors.lieuNaissance?.message}>
                <input {...form1.register("lieuNaissance")} className={inputClass} placeholder="Dakar" />
              </InputField>
              <InputField label="Pays *">
                <select {...form1.register("pays")} className={inputClass}>
                  <option value="Sénégal">Sénégal</option>
                  <option value="Mali">Mali</option>
                  <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                  <option value="Guinée">Guinée</option>
                  <option value="Mauritanie">Mauritanie</option>
                  <option value="Gambie">Gambie</option>
                </select>
              </InputField>
              <InputField label="Nationalité *">
                <input {...form1.register("nationalite")} className={inputClass} placeholder="Sénégalaise" />
              </InputField>
              <InputField label="N° CNI">
                <input {...form1.register("cni")} className={inputClass} placeholder="1 23456789" />
              </InputField>
            </div>
            <button type="submit" className="flex items-center gap-2 w-full justify-center py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors mt-2">
              Suivant <ArrowRight size={16} />
            </button>
          </form>
        )}

        {/* Step 2 */}
        {currentStep === 2 && (
          <form onSubmit={handleStep2} className="bg-card border border-border rounded-2xl p-6 space-y-4" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="font-bold text-foreground text-lg mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Inscription Académique</h3>
            <InputField label="Filière *" error={form2.formState.errors.filiereId?.message}>
              <select {...form2.register("filiereId")} className={inputClass} data-testid="select-filiere">
                <option value="">Sélectionner une filière</option>
                {FILIERES.filter((f) => f.statut === "actif").map((f) => (
                  <option key={f.id} value={f.id}>{f.code} – {f.nom}</option>
                ))}
              </select>
            </InputField>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Niveau *" error={form2.formState.errors.niveauId?.message}>
                <select {...form2.register("niveauId")} className={inputClass} data-testid="select-niveau">
                  <option value="">Sélectionner</option>
                  {filteredNiveaux.map((n) => <option key={n.id} value={n.id}>{n.nom}</option>)}
                </select>
              </InputField>
              <InputField label="Classe *" error={form2.formState.errors.classeId?.message}>
                <select {...form2.register("classeId")} className={inputClass} data-testid="select-classe">
                  <option value="">Sélectionner</option>
                  {filteredClasses.map((c) => <option key={c.id} value={c.id}>{c.nom} ({c.inscrits}/{c.max})</option>)}
                </select>
              </InputField>
            </div>
            <InputField label="Année académique *">
              <select {...form2.register("annee")} className={inputClass}>
                <option value="2025-2026">2025-2026</option>
                <option value="2024-2025">2024-2025</option>
              </select>
            </InputField>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Matricule (généré automatiquement)</label>
              <input
                type="text"
                readOnly
                value={selectedFiliere ? generateMatricule() : "—"}
                className="w-full px-3 py-2.5 text-sm border border-border rounded-xl bg-muted/50 font-mono cursor-not-allowed"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setCurrentStep(1)} className="flex items-center gap-2 flex-1 justify-center py-3 border border-border rounded-xl font-medium hover:bg-muted transition-colors">
                <ArrowLeft size={16} /> Retour
              </button>
              <button type="submit" className="flex items-center gap-2 flex-1 justify-center py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
                Suivant <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* Step 3 */}
        {currentStep === 3 && (
          <form onSubmit={handleStep3} className="bg-card border border-border rounded-2xl p-6 space-y-4" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="font-bold text-foreground text-lg mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Contacts</h3>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Email *" error={form3.formState.errors.email?.message}>
                <input {...form3.register("email")} type="email" className={inputClass} placeholder="prenom.nom@edu.sn" data-testid="input-email" />
              </InputField>
              <InputField label="Téléphone">
                <input {...form3.register("telephone")} className={inputClass} placeholder="77 XXX XX XX" />
              </InputField>
              <InputField label="Adresse">
                <input {...form3.register("adresse")} className={inputClass + " col-span-2"} placeholder="Quartier, Ville" />
              </InputField>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-xs font-semibold text-muted-foreground mb-3">Tuteur / Contact d'urgence</p>
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Nom du tuteur">
                  <input {...form3.register("nomTuteur")} className={inputClass} placeholder="Mamadou SY" />
                </InputField>
                <InputField label="Tél. tuteur">
                  <input {...form3.register("telTuteur")} className={inputClass} placeholder="77 XXX XX XX" />
                </InputField>
              </div>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setCurrentStep(2)} className="flex items-center gap-2 flex-1 justify-center py-3 border border-border rounded-xl font-medium hover:bg-muted transition-colors">
                <ArrowLeft size={16} /> Retour
              </button>
              <button type="submit" className="flex items-center gap-2 flex-1 justify-center py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
                Suivant <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* Step 4 — Confirmation */}
        {currentStep === 4 && (
          <div className="bg-card border border-border rounded-2xl p-6" style={{ boxShadow: "var(--shadow-sm)" }}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <ClipboardCheck size={28} className="text-emerald-600" />
              </div>
              <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>Confirmer l'inscription</h3>
              <p className="text-sm text-muted-foreground">Vérifiez les informations avant de créer le compte</p>
            </div>
            <div className="bg-muted/30 rounded-xl border border-border p-4 space-y-2 mb-6">
              {step1Data && (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Nom complet</span>
                    <span className="font-semibold text-foreground">{step1Data.prenom} {step1Data.nom}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sexe</span>
                    <span className="font-medium text-foreground">{step1Data.sexe === "M" ? "Masculin" : "Féminin"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date de naissance</span>
                    <span className="font-medium text-foreground">{step1Data.dateNaissance}</span>
                  </div>
                </>
              )}
              {step2Data && (
                <>
                  <div className="flex justify-between text-sm border-t border-border pt-2 mt-2">
                    <span className="text-muted-foreground">Filière</span>
                    <span className="font-medium text-foreground">{FILIERES.find((f) => f.id === step2Data.filiereId)?.code}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Classe</span>
                    <span className="font-medium text-foreground">{CLASSES.find((c) => c.id === step2Data.classeId)?.nom}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Année</span>
                    <span className="font-medium text-foreground">{step2Data.annee}</span>
                  </div>
                </>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setCurrentStep(3)} className="flex items-center gap-2 flex-1 justify-center py-3 border border-border rounded-xl font-medium hover:bg-muted transition-colors">
                <ArrowLeft size={16} /> Retour
              </button>
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 flex-1 justify-center py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors"
                data-testid="btn-create-student"
              >
                <Check size={16} /> Créer le compte
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
