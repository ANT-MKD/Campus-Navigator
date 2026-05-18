import { useState } from "react";
import { useLocation } from "wouter";
import { Plus, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { SEANCES, CLASSES } from "@/data/mockData";
import { cn } from "@/lib/utils";

const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 8h → 19h

const TYPE_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  CM: { bg: "#eef2ff", border: "#4f46e5", text: "#4f46e5" },
  TD: { bg: "#ecfdf5", border: "#10b981", text: "#10b981" },
  TP: { bg: "#f5f3ff", border: "#8b5cf6", text: "#8b5cf6" },
  EX: { bg: "#fef2f2", border: "#ef4444", text: "#ef4444" },
};

function timeToPixels(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return (h - 8) * 80 + m * (80 / 60);
}

function getDuration(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return (eh * 60 + em - (sh * 60 + sm)) * (80 / 60);
}

export default function SchedulePage() {
  const [, setLocation] = useLocation();
  const [selectedClasse, setSelectedClasse] = useState("cl1");
  const [view, setView] = useState<"week" | "day">("week");
  const [hoveredSeance, setHoveredSeance] = useState<string | null>(null);

  const filteredSeances = SEANCES.filter((s) => !selectedClasse || s.classeId === selectedClasse);

  const now = new Date();
  const todayDow = now.getDay() === 0 ? 7 : now.getDay();
  const currentTimeY = (now.getHours() - 8) * 80 + now.getMinutes() * (80 / 60);
  const showTimeLine = now.getHours() >= 8 && now.getHours() < 20;

  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1);
  const weekLabel = `${weekStart.getDate()} – ${new Date(weekStart.getTime() + 5 * 86400000).getDate()} mai 2026`;

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Académiques" }, { label: "Emploi du Temps" }]}
        title="Emploi du Temps"
        actions={
          <button onClick={() => setLocation("/admin/schedule/new")} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={15} /> Ajouter une séance
          </button>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-5 bg-card border border-border rounded-xl p-4" style={{ boxShadow: "var(--shadow-sm)" }}>
        <select
          value={selectedClasse}
          onChange={(e) => setSelectedClasse(e.target.value)}
          className="px-3 py-2 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
          data-testid="select-classe"
        >
          <option value="">Toutes les classes</option>
          {CLASSES.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
        </select>

        <div className="flex items-center gap-2 ml-auto">
          <button className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"><ChevronLeft size={16} /></button>
          <span className="text-sm font-medium text-foreground px-2">Sem. du {weekLabel}</span>
          <button className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"><ChevronRight size={16} /></button>
          <button className="px-3 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors">Aujourd'hui</button>
        </div>

        <div className="flex gap-1 bg-muted rounded-lg p-0.5">
          {(["week", "day"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${view === v ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              {v === "week" ? "Semaine" : "Jour"}
            </button>
          ))}
        </div>
      </div>

      {/* Type legend */}
      <div className="flex gap-3 mb-4">
        {Object.entries(TYPE_COLORS).map(([type, c]) => (
          <div key={type} className="flex items-center gap-1.5 text-xs font-medium" style={{ color: c.text }}>
            <span className="w-3 h-3 rounded-sm" style={{ background: c.bg, border: `2px solid ${c.border}` }} />
            {type}
          </div>
        ))}
      </div>

      {/* Schedule grid */}
      <div className="bg-card border border-border rounded-xl overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
        {/* Header row */}
        <div className="grid" style={{ gridTemplateColumns: "64px repeat(6, 1fr)" }}>
          <div className="border-b border-r border-border" />
          {JOURS.map((j, i) => (
            <div
              key={j}
              className={cn(
                "px-3 py-3 text-center text-xs font-semibold border-b border-r border-border last:border-r-0",
                i + 1 === todayDow && "bg-primary/5 text-primary"
              )}
            >
              <div className="text-foreground">{j}</div>
              {i + 1 === todayDow && (
                <div className="w-1.5 h-1.5 rounded-full bg-primary mx-auto mt-1" />
              )}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="grid relative" style={{ gridTemplateColumns: "64px repeat(6, 1fr)" }}>
          {/* Time column */}
          <div className="border-r border-border">
            {HOURS.map((h) => (
              <div key={h} className="h-20 border-b border-border last:border-0 flex items-start justify-end pr-2 pt-1">
                <span className="text-[10px] text-muted-foreground">{h}:00</span>
              </div>
            ))}
          </div>

          {/* Day columns */}
          {JOURS.map((_, dayIdx) => {
            const dayNum = dayIdx + 1;
            const daySeances = filteredSeances.filter((s) => s.jour === dayNum);
            return (
              <div key={dayIdx} className={cn("relative border-r border-border last:border-r-0", dayNum === todayDow && "bg-primary/[0.02]")}>
                {/* Hour lines */}
                {HOURS.map((h) => (
                  <div key={h} className="h-20 border-b border-border/50 last:border-0" />
                ))}

                {/* Events */}
                {daySeances.map((s) => {
                  const colors = TYPE_COLORS[s.type] ?? TYPE_COLORS.CM;
                  const top = timeToPixels(s.heureDebut);
                  const height = getDuration(s.heureDebut, s.heureFin);
                  const isHovered = hoveredSeance === s.id;
                  return (
                    <div
                      key={s.id}
                      className="absolute left-1 right-1 rounded-lg px-2 py-1.5 cursor-pointer transition-all overflow-hidden"
                      style={{
                        top: `${top}px`,
                        height: `${height}px`,
                        background: colors.bg,
                        borderLeft: `3px solid ${colors.border}`,
                        zIndex: isHovered ? 10 : 5,
                        boxShadow: isHovered ? "0 4px 12px rgba(0,0,0,0.15)" : "var(--shadow-sm)",
                      }}
                      onMouseEnter={() => setHoveredSeance(s.id)}
                      onMouseLeave={() => setHoveredSeance(null)}
                      data-testid={`seance-${s.id}`}
                    >
                      <div className="text-[10px] font-bold truncate" style={{ color: colors.text }}>{s.ec}</div>
                      <div className="text-[9px] text-muted-foreground">{s.heureDebut}–{s.heureFin}</div>
                      {height > 60 && (
                        <>
                          <div className="text-[9px] text-muted-foreground truncate">{s.salle}</div>
                          <div className="text-[9px] text-muted-foreground">{s.prof.split(" ").pop()}</div>
                        </>
                      )}
                      {isHovered && (
                        <div className="absolute bottom-1 right-1">
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: colors.border, color: "white" }}>
                            {s.type}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Current time line */}
                {dayNum === todayDow && showTimeLine && (
                  <div
                    className="absolute left-0 right-0 z-20 pointer-events-none flex items-center"
                    style={{ top: `${currentTimeY}px` }}
                  >
                    <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                    <div className="flex-1 h-[1.5px] bg-red-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
