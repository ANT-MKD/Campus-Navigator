import { useState } from "react";
import { useLocation } from "wouter";
import { Users, TrendingUp, AlertTriangle, BarChart3, ArrowRight, Clock } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { KPICard } from "@/components/admin/KPICard";
import { UserAvatar } from "@/components/admin/UserAvatar";
import { formatCFA, formatDate } from "@/lib/utils";
import { REVENUE_DATA, SUCCESS_RATE_DATA, PAIEMENTS, NOTIFICATIONS, SEANCES } from "@/data/mockData";

const MOYEN_COLORS: Record<string, string> = {
  Wave: "#2563eb",
  OrangeMoney: "#ea580c",
  Virement: "#4f46e5",
  Especes: "#10b981",
};

const MOYEN_LABELS: Record<string, string> = {
  Wave: "Wave",
  OrangeMoney: "Orange Money",
  Virement: "Virement",
  Especes: "Espèces",
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-xl p-3 shadow-lg text-sm">
        <div className="font-semibold text-foreground mb-1">{label}</div>
        {payload.map((p) => (
          <div key={p.name} className="text-muted-foreground">
            {p.name === "recettes" ? "Recettes" : "Dépenses"} : {formatCFA(p.value)}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const [chartType, setChartType] = useState<"bar" | "line">("bar");
  const [pieType, setPieType] = useState<"donut" | "pie">("donut");

  const today = new Date();
  const dayName = today.toLocaleDateString("fr-FR", { weekday: "long" });
  const dayNum = today.getDate();
  const todayDayOfWeek = today.getDay() === 0 ? 7 : today.getDay();
  const todaySeances = SEANCES.filter((s) => s.jour === todayDayOfWeek);

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
            Bonjour, Ousmane
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {dayName.charAt(0).toUpperCase() + dayName.slice(1)} {dayNum} — {formatDate(today)}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setLocation("/admin/students/new")}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
            data-testid="btn-new-student"
          >
            + Inscrire Étudiant
          </button>
          <button
            onClick={() => setLocation("/admin/paiements/new")}
            className="flex items-center gap-1.5 px-4 py-2 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-muted transition-colors"
            data-testid="btn-new-payment"
          >
            Enregistrer Paiement
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          icon={Users}
          label="Étudiants inscrits"
          value="847"
          trend="+12 ce mois"
          trendDirection="up"
          accentColor="#4f46e5"
          onClick={() => setLocation("/admin/students")}
        />
        <KPICard
          icon={TrendingUp}
          label="Revenus du mois"
          value={formatCFA(14250000)}
          trend="+8% vs avril"
          trendDirection="up"
          accentColor="#10b981"
          onClick={() => setLocation("/admin/transactions")}
        />
        <KPICard
          icon={AlertTriangle}
          label="Impayés actifs"
          value="38 étudiants"
          trend="Voir la liste"
          trendDirection="down"
          accentColor="#ef4444"
          onClick={() => setLocation("/admin/paiements")}
        />
        <KPICard
          icon={BarChart3}
          label="Taux de réussite"
          value="76%"
          trend="+2% vs S1"
          trendDirection="up"
          accentColor="#f59e0b"
          onClick={() => setLocation("/admin/moyennes")}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-5 gap-4 mb-6">
        {/* Revenue chart */}
        <div className="lg:col-span-3 bg-card border border-border rounded-xl p-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>Évolution des Revenus</h3>
              <p className="text-xs text-muted-foreground">Sept 2025 – Juin 2026</p>
            </div>
            <div className="flex gap-1 bg-muted rounded-lg p-0.5">
              {(["bar", "line"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setChartType(t)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${chartType === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
                >
                  {t === "bar" ? "Barres" : "Courbe"}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            {chartType === "bar" ? (
              <BarChart data={REVENUE_DATA} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="mois" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="recettes" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="depenses" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={REVENUE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="mois" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="recettes" stroke="#4f46e5" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="depenses" stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="4 4" />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Success Rate */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>Taux de Réussite</h3>
              <p className="text-xs text-muted-foreground">Par filière — S1 2025</p>
            </div>
            <div className="flex gap-1 bg-muted rounded-lg p-0.5">
              {(["donut", "pie"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setPieType(t)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors ${pieType === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
                >
                  {t === "donut" ? "Donut" : "Camembert"}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={SUCCESS_RATE_DATA} cx="50%" cy="50%" outerRadius={65} innerRadius={pieType === "donut" ? 35 : 0} dataKey="value">
                {SUCCESS_RATE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, "Taux de réussite"]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {SUCCESS_RATE_DATA.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                <span className="text-muted-foreground">{d.name}</span>
                <span className="font-semibold text-foreground ml-auto">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        {/* Recent Payments */}
        <div className="bg-card border border-border rounded-xl" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>Paiements récents</h3>
            <button onClick={() => setLocation("/admin/paiements")} className="text-xs text-primary hover:underline flex items-center gap-1">
              Voir tout <ArrowRight size={11} />
            </button>
          </div>
          <div className="divide-y divide-border">
            {PAIEMENTS.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3">
                <UserAvatar name={p.etudiant} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{p.etudiant}</div>
                  <div className="text-xs text-muted-foreground">{p.rubrique}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-bold text-foreground">{formatCFA(p.montant)}</div>
                  <span
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${MOYEN_COLORS[p.moyen] ?? "#64748b"}15`,
                      color: MOYEN_COLORS[p.moyen] ?? "#64748b",
                    }}
                  >
                    {MOYEN_LABELS[p.moyen] ?? p.moyen}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts + Schedule */}
        <div className="flex flex-col gap-4">
          {/* Alerts */}
          <div className="bg-card border border-border rounded-xl" style={{ boxShadow: "var(--shadow-sm)" }}>
            <div className="px-5 py-4 border-b border-border">
              <h3 className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>Alertes intelligentes</h3>
            </div>
            <div className="divide-y divide-border">
              {NOTIFICATIONS.filter((n) => !n.lue).map((n) => (
                <div key={n.id} className="flex items-start gap-3 px-5 py-3">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                    style={{ background: n.type === "danger" ? "#ef4444" : n.type === "warning" ? "#f59e0b" : n.type === "success" ? "#10b981" : "#4f46e5" }}
                  />
                  <div>
                    <p className="text-xs text-foreground leading-relaxed">{n.message}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{n.temps}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's schedule */}
          <div className="bg-card border border-border rounded-xl" style={{ boxShadow: "var(--shadow-sm)" }}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
                Planning aujourd'hui
              </h3>
              <button onClick={() => setLocation("/admin/schedule")} className="text-xs text-primary hover:underline flex items-center gap-1">
                Voir tout <ArrowRight size={11} />
              </button>
            </div>
            {todaySeances.length === 0 ? (
              <div className="px-5 py-6 text-center text-sm text-muted-foreground">Aucune séance aujourd'hui</div>
            ) : (
              <div className="divide-y divide-border">
                {todaySeances.map((s) => (
                  <div key={s.id} className="flex items-center gap-3 px-5 py-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0 w-20">
                      <Clock size={11} />
                      {s.heureDebut}
                    </div>
                    <div
                      className="w-1 h-8 rounded-full flex-shrink-0"
                      style={{ background: s.type === "CM" ? "#4f46e5" : s.type === "TD" ? "#10b981" : s.type === "TP" ? "#8b5cf6" : "#ef4444" }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">{s.ec}</div>
                      <div className="text-[10px] text-muted-foreground">{s.classe} · {s.salle}</div>
                    </div>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: s.type === "CM" ? "#eef2ff" : s.type === "TD" ? "#ecfdf5" : s.type === "TP" ? "#f5f3ff" : "#fef2f2",
                        color: s.type === "CM" ? "#4f46e5" : s.type === "TD" ? "#10b981" : s.type === "TP" ? "#8b5cf6" : "#ef4444",
                      }}
                    >
                      {s.type}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "+ Inscrire Étudiant", href: "/admin/students/new", color: "#4f46e5" },
          { label: "Enregistrer Paiement", href: "/admin/paiements/new", color: "#10b981" },
          { label: "Saisir des Notes", href: "/admin/notes", color: "#f59e0b" },
          { label: "Créer une Classe", href: "/admin/classes/new", color: "#8b5cf6" },
        ].map((a) => (
          <button
            key={a.label}
            onClick={() => setLocation(a.href)}
            className="py-3 px-4 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-muted transition-all text-center hover:-translate-y-0.5 hover:shadow-md"
            style={{ boxShadow: "var(--shadow-sm)" }}
            data-testid={`quick-action-${a.label}`}
          >
            <span style={{ color: a.color }}>{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
