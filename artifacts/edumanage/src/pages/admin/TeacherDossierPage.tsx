import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Edit, BookOpen, Calendar, DollarSign, FileText } from "lucide-react";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { ENSEIGNANTS, SEANCES, VACATIONS } from "@/data/mockData";
import { formatCFA, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TeacherDossierPageProps {
  id: string;
}

const GRADE_COLORS: Record<string, { bg: string; text: string }> = {
  Permanent: { bg: "#ecfdf5", text: "#10b981" },
  Vacataire: { bg: "#fffbeb", text: "#f59e0b" },
  Contractuel: { bg: "#eff6ff", text: "#3b82f6" },
};

export default function TeacherDossierPage({ id }: TeacherDossierPageProps) {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("informations");

  const teacher = ENSEIGNANTS.find((e) => e.id === id);
  if (!teacher) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-bold text-foreground mb-2">Enseignant introuvable</h2>
        <button onClick={() => setLocation("/admin/teachers")} className="text-primary hover:underline text-sm">
          Retour à la liste
        </button>
      </div>
    );
  }

  const teacherVacations = VACATIONS.filter((v) => v.enseignantId === id);
  const gradeColors = GRADE_COLORS[teacher.grade] ?? { bg: "#f1f5f9", text: "#64748b" };

  const TABS = [
    { key: "informations", label: "Informations", icon: FileText },
    { key: "modules", label: "Modules", icon: BookOpen },
    { key: "planning", label: "Planning", icon: Calendar },
    { key: "vacations", label: "Vacations", icon: DollarSign },
  ];

  return (
    <div>
      <button
        onClick={() => setLocation("/admin/teachers")}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-5 transition-colors"
      >
        <ArrowLeft size={15} /> Retour aux enseignants
      </button>

      <div className="bg-card border border-border rounded-2xl p-6 mb-5 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ boxShadow: "var(--shadow-sm)" }}>
        <UserAvatar name={`${teacher.prenom} ${teacher.nom}`} size="lg" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h1 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
              {teacher.prenom} {teacher.nom}
            </h1>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: gradeColors.bg, color: gradeColors.text }}>
              {teacher.grade}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="font-mono font-bold text-foreground" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              {teacher.matricule}
            </span>
            <span>·</span>
            <span>{teacher.specialite}</span>
            <span>·</span>
            <span>{formatCFA(teacher.tauxHoraire)}/h</span>
          </div>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-xl text-xs font-medium hover:bg-muted transition-colors">
          <Edit size={13} /> Modifier
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted rounded-xl p-1 mb-5 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-all whitespace-nowrap",
              activeTab === tab.key ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon size={14} /> {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6" style={{ boxShadow: "var(--shadow-sm)" }}>
        {activeTab === "informations" && (
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-foreground mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Profil</h3>
              {[
                { label: "Prénom & Nom", value: `${teacher.prenom} ${teacher.nom}` },
                { label: "Matricule", value: teacher.matricule, mono: true },
                { label: "Grade", value: teacher.grade },
                { label: "Spécialité", value: teacher.specialite },
                { label: "Taux horaire", value: formatCFA(teacher.tauxHoraire) },
                { label: "Modules assignés", value: teacher.modulesAssignes },
                { label: "Heures ce mois", value: `${teacher.heuresMois}h` },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <span className="text-xs text-muted-foreground w-36 flex-shrink-0">{f.label}</span>
                  <span className={cn("text-sm text-foreground font-medium", f.mono && "font-mono")} style={f.mono ? { fontFamily: "JetBrains Mono, monospace" } : {}}>
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "modules" && (
          <div>
            <h3 className="font-bold text-foreground mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Modules enseignés</h3>
            <div className="space-y-2">
              {SEANCES.filter((s) => s.prof.includes(teacher.nom)).map((s) => (
                <div key={s.id} className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-border">
                  <div
                    className="w-2 h-10 rounded-full flex-shrink-0"
                    style={{ background: s.type === "CM" ? "#4f46e5" : s.type === "TD" ? "#10b981" : "#8b5cf6" }}
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">{s.ec}</div>
                    <div className="text-xs text-muted-foreground">{s.classe} · {s.salle}</div>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{
                      background: s.type === "CM" ? "#eef2ff" : s.type === "TD" ? "#ecfdf5" : "#f5f3ff",
                      color: s.type === "CM" ? "#4f46e5" : s.type === "TD" ? "#10b981" : "#8b5cf6",
                    }}
                  >
                    {s.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "planning" && (
          <div className="text-center py-8 text-muted-foreground text-sm">
            <Calendar size={32} className="mx-auto mb-2 opacity-30" />
            Planning disponible dans la vue Emploi du Temps
          </div>
        )}

        {activeTab === "vacations" && (
          <div>
            <h3 className="font-bold text-foreground mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Vacations</h3>
            {teacherVacations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Aucune vacation enregistrée</p>
            ) : (
              <div className="space-y-3">
                {teacherVacations.map((v) => (
                  <div key={v.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl border border-border">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground">{v.mois}</div>
                      <div className="text-xs text-muted-foreground">{v.heuresCm}h CM · {v.heuresTd}h TD</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-foreground">{formatCFA(v.montantTotal)}</div>
                      <div className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full mt-1",
                        v.statut === "paye" ? "bg-emerald-50 text-emerald-600" : v.statut === "valide" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
                      )}>
                        {v.statut}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
