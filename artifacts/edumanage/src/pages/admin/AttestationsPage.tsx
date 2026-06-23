import { useState } from "react";
import { FileText, Printer, Eye, Search, X, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { ETUDIANTS } from "@/data/mockData";
import { formatDate, cn } from "@/lib/utils";

type AttestationType = "scolarite" | "inscription" | "reussite" | "stage";

const TYPES: { key: AttestationType; label: string; desc: string }[] = [
  { key: "scolarite", label: "Certificat de Scolarité", desc: "Attestation d'inscription en cours pour l'année académique" },
  { key: "inscription", label: "Reçu d'Inscription", desc: "Confirmation d'inscription avec détail des frais payés" },
  { key: "reussite", label: "Attestation de Réussite", desc: "Confirme la validation de l'année avec mention" },
  { key: "stage", label: "Lettre de Recommandation Stage", desc: "Lettre officielle pour demande de stage" },
];

function buildCertHtml(etudiant: typeof ETUDIANTS[0], type: AttestationType): string {
  const now = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const num = `${type.toUpperCase().slice(0, 3)}-2026-${etudiant.matricule.split("-").pop()?.padStart(4, "0")}`;

  const bodyMap: Record<AttestationType, string> = {
    scolarite: `
      <p>Je soussigné(e), le Directeur Général de <strong>EduManage Institut Supérieur de Formation</strong>, certifie par la présente que :</p>
      <div style="background:#f0f4ff;border:1px solid #c7d2fe;border-radius:8px;padding:16px 20px;margin:20px 0;">
        <p style="margin:0;font-size:15px;font-weight:700;color:#1e3a8a;">${etudiant.prenom} ${etudiant.nom}</p>
        <p style="margin:4px 0 0;font-size:12px;color:#6b7280;font-family:monospace;">Matricule : ${etudiant.matricule}</p>
      </div>
      <p>est régulièrement inscrit(e) dans notre établissement pour l'année académique <strong>2025-2026</strong>, en :</p>
      <ul style="margin:10px 0 10px 20px;font-size:12px;color:#374151;">
        <li><strong>Filière :</strong> ${etudiant.filiere}</li>
        <li><strong>Classe :</strong> ${etudiant.classe}</li>
        <li><strong>Niveau :</strong> ${etudiant.niveau}</li>
      </ul>
      <p>Ce certificat est délivré à l'intéressé(e) pour servir et valoir ce que de droit.</p>
    `,
    inscription: `
      <p>Nous certifions que <strong>${etudiant.prenom} ${etudiant.nom}</strong> (matricule : <code>${etudiant.matricule}</code>) a procédé à son inscription pour l'année académique <strong>2025-2026</strong> dans notre établissement.</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:11px;">
        <tr style="background:#f9fafb;"><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;">Filière</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${etudiant.filiere}</td></tr>
        <tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;">Classe</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${etudiant.classe}</td></tr>
        <tr style="background:#f9fafb;"><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;">Frais d'inscription</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">150 000 FCFA — PAYÉ</td></tr>
        <tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;">Scolarité S1</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">350 000 FCFA — PAYÉ</td></tr>
      </table>
      <p>Ce reçu constitue la preuve officielle de l'inscription de l'étudiant(e) dans notre établissement.</p>
    `,
    reussite: `
      <p>Nous certifions que <strong>${etudiant.prenom} ${etudiant.nom}</strong> (matricule : <code>${etudiant.matricule}</code>), inscrit(e) en <strong>${etudiant.filiere} — ${etudiant.classe}</strong>, a validé avec succès le <strong>Semestre 1 de l'année académique 2025-2026</strong>.</p>
      <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);color:white;border-radius:8px;padding:16px 20px;margin:20px 0;text-align:center;">
        <div style="font-size:11px;opacity:0.8;text-transform:uppercase;letter-spacing:1px;">Résultat final</div>
        <div style="font-size:24px;font-weight:900;margin:4px 0;">13.33 / 20</div>
        <div style="font-size:14px;font-weight:700;">Mention ASSEZ BIEN</div>
        <div style="font-size:11px;opacity:0.8;margin-top:4px;">30 crédits validés — Rang 3/52</div>
      </div>
      <p>Ce résultat lui permet de passer en année supérieure pour l'année académique 2026-2027.</p>
    `,
    stage: `
      <p>Nous soussignés, la Direction Académique de <strong>EduManage Institut Supérieur de Formation</strong>, recommandons vivement auprès de votre entreprise :</p>
      <div style="background:#f0f4ff;border:1px solid #c7d2fe;border-radius:8px;padding:16px 20px;margin:20px 0;">
        <p style="margin:0;font-size:15px;font-weight:700;color:#1e3a8a;">${etudiant.prenom} ${etudiant.nom}</p>
        <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Étudiant(e) en ${etudiant.filiere} — ${etudiant.classe} · Année 2025-2026</p>
      </div>
      <p>Cet(te) étudiant(e) suit actuellement un cursus en <strong>${etudiant.filiere}</strong> et souhaite effectuer un stage dans votre structure dans le cadre de sa formation.</p>
      <p>Nous vous prions de bien vouloir lui réserver le meilleur accueil et de lui accorder toute l'attention nécessaire à sa formation professionnelle.</p>
      <p>Nous restons disponibles pour tout renseignement complémentaire.</p>
    `,
  };

  return `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"/>
<title>${TYPES.find(t => t.key === type)?.label} — ${etudiant.prenom} ${etudiant.nom}</title>
<style>
  @page { size: A4; margin: 20mm 18mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Georgia, serif; font-size: 12px; color: #111827; background: white; line-height: 1.7; }
  .header { display: flex; align-items: flex-start; justify-content: space-between; border-bottom: 3px solid #4f46e5; padding-bottom: 14px; margin-bottom: 20px; }
  .logo-name { font-family: Arial; font-size: 22px; font-weight: 900; color: #4f46e5; }
  .logo-sub { font-size: 9px; color: #6b7280; letter-spacing: 1px; text-transform: uppercase; margin-top: 2px; }
  .stamp { width: 64px; height: 64px; border: 2px solid #4f46e5; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #4f46e5; text-align: center; font-family: Arial; }
  .doc-ref { font-size: 9px; color: #9ca3af; font-family: monospace; margin-top: 3px; }
  .title-block { text-align: center; margin-bottom: 24px; }
  .title-block h1 { font-family: Arial; font-size: 17px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; color: #111827; }
  .title-block .sub { font-size: 10px; color: #4f46e5; font-family: Arial; font-weight: 700; margin-top: 4px; }
  .body-text p { margin-bottom: 12px; font-size: 12px; }
  .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 32px; }
  .sig-box { border-top: 1px solid #d1d5db; padding-top: 8px; text-align: center; }
  .sig-label { font-size: 9px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 24px; font-family: Arial; }
  .sig-line { font-size: 9px; color: #9ca3af; border-top: 1px dashed #d1d5db; padding-top: 4px; font-family: Arial; }
  .footer { margin-top: 20px; border-top: 1px solid #e5e7eb; padding-top: 8px; display: flex; justify-content: space-between; font-size: 8px; color: #9ca3af; font-family: Arial; }
  @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style></head><body>
  <div class="header">
    <div><div class="logo-name">EduManage</div><div class="logo-sub">Institut Supérieur de Formation</div><div style="font-size:9px;color:#6b7280;margin-top:4px;">Dakar, Sénégal · Tél: +221 33 000 00 00</div></div>
    <div class="stamp"><span style="font-size:7px;font-weight:700;">OFFICIEL</span><span style="font-size:10px;font-weight:900;">2025<br/>2026</span><span style="font-size:7px;">EduManage</span></div>
    <div style="text-align:right;"><div style="font-size:10px;color:#6b7280;">Réf. : <span style="font-family:monospace;">${num}</span></div><div style="font-size:9px;color:#6b7280;margin-top:3px;">Délivré le ${now}</div><div style="font-size:9px;color:#6b7280;margin-top:2px;">Dakar, Sénégal</div></div>
  </div>
  <div class="title-block">
    <div style="font-size:10px;color:#9ca3af;letter-spacing:2px;text-transform:uppercase;font-family:Arial;margin-bottom:6px;">Document Officiel</div>
    <h1>${TYPES.find(t => t.key === type)?.label}</h1>
    <div class="sub">Année Académique 2025-2026</div>
  </div>
  <div class="body-text">${bodyMap[type]}</div>
  <div class="signatures">
    <div class="sig-box"><div class="sig-label">Le Directeur Académique</div><div class="sig-line">Signature &amp; Cachet Officiel</div></div>
    <div class="sig-box"><div class="sig-label">Le Directeur Général</div><div class="sig-line">Signature &amp; Cachet Officiel</div></div>
  </div>
  <div class="footer">
    <span>EduManage Institut — Dakar, Sénégal</span><span>Document certifié conforme — ${now}</span><span>Réf. ${num}</span>
  </div>
<script>window.onload=function(){window.print();}</script>
</body></html>`;
}

export default function AttestationsPage() {
  const [selectedType, setSelectedType] = useState<AttestationType>("scolarite");
  const [search, setSearch] = useState("");
  const [previewEtu, setPreviewEtu] = useState<typeof ETUDIANTS[0] | null>(null);
  const [generated, setGenerated] = useState<Set<string>>(new Set());

  const filtered = ETUDIANTS.filter((e) =>
    `${e.prenom} ${e.nom} ${e.matricule} ${e.classe}`.toLowerCase().includes(search.toLowerCase())
  );

  const printCert = (etu: typeof ETUDIANTS[0]) => {
    const html = buildCertHtml(etu, selectedType);
    const win = window.open("", "_blank", "width=900,height=1100");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    setGenerated((prev) => new Set([...prev, `${etu.id}-${selectedType}`]));
  };

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Admin" }, { label: "Évaluations" }, { label: "Attestations & Certificats" }]}
        title="Attestations & Certificats"
        subtitle="Génération de documents officiels — certificat de scolarité, attestation de réussite, lettres"
      />

      {/* Type selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {TYPES.map((t) => (
          <button
            key={t.key}
            onClick={() => setSelectedType(t.key)}
            className={cn(
              "text-left p-4 rounded-xl border transition-all",
              selectedType === t.key
                ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20"
                : "border-border bg-card hover:border-primary/40"
            )}
            style={{ boxShadow: "var(--shadow-sm)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center", selectedType === t.key ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>
                <FileText size={13} />
              </div>
              {selectedType === t.key && <CheckCircle size={13} className="text-primary" />}
            </div>
            <div className={cn("text-xs font-bold", selectedType === t.key ? "text-primary" : "text-foreground")}>{t.label}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed">{t.desc}</div>
          </button>
        ))}
      </div>

      {/* Student list */}
      <div className="bg-card border border-border rounded-xl overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Sélectionner un étudiant</h3>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nom, matricule, classe..."
              className="pl-8 pr-3 py-1.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 w-56"
            />
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              {["Étudiant", "Matricule", "Classe", "Filière", "Statut", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((etu) => {
              const alreadyGenerated = generated.has(`${etu.id}-${selectedType}`);
              return (
                <tr key={etu.id} className="border-b border-border/60 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{etu.prenom} {etu.nom}</td>
                  <td className="px-4 py-3"><span className="font-mono text-xs text-muted-foreground">{etu.matricule}</span></td>
                  <td className="px-4 py-3"><span className="text-xs font-semibold px-2 py-0.5 bg-muted rounded-lg">{etu.classe}</span></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{etu.filiere}</td>
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full",
                      etu.statut === "inscrit" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" :
                      "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
                    )}>
                      {etu.statut === "inscrit" ? "Inscrit" : "Suspendu"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setPreviewEtu(etu)} className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-muted-foreground border border-border rounded-lg hover:bg-muted hover:text-foreground transition-colors">
                        <Eye size={11} /> Aperçu
                      </button>
                      <button onClick={() => printCert(etu)} className={cn("flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors", alreadyGenerated ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-primary text-white hover:bg-primary/90")}>
                        <Printer size={11} /> {alreadyGenerated ? "Ré-imprimer" : "Imprimer PDF"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Preview modal */}
      {previewEtu && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setPreviewEtu(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-slate-700 flex-shrink-0">
              <div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Aperçu — {TYPES.find(t => t.key === selectedType)?.label}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{previewEtu.prenom} {previewEtu.nom} · {previewEtu.matricule}</p>
              </div>
              <button onClick={() => setPreviewEtu(null)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"><X size={16} className="text-gray-500" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-slate-800">
              <div className="bg-white text-gray-900 rounded-xl shadow-lg mx-auto p-8" style={{ maxWidth: 580, fontFamily: "Georgia, serif", lineHeight: 1.7 }}>
                {/* Header */}
                <div className="flex items-start justify-between border-b-2 border-indigo-600 pb-4 mb-5">
                  <div>
                    <div style={{ fontFamily: "Arial", fontSize: 20, fontWeight: 900, color: "#4f46e5" }}>EduManage</div>
                    <div style={{ fontSize: 9, color: "#6b7280", letterSpacing: 1, textTransform: "uppercase" }}>Institut Supérieur de Formation</div>
                  </div>
                  <div style={{ width: 56, height: 56, border: "2px solid #4f46e5", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#4f46e5", textAlign: "center" }}>
                    <span style={{ fontSize: 7, fontWeight: 700, fontFamily: "Arial" }}>OFFICIEL</span>
                    <span style={{ fontSize: 9, fontWeight: 900, fontFamily: "Arial" }}>2025<br/>2026</span>
                  </div>
                </div>
                {/* Title */}
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <div style={{ fontSize: 9, color: "#9ca3af", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Arial" }}>Document Officiel</div>
                  <div style={{ fontSize: 16, fontWeight: 900, textTransform: "uppercase", fontFamily: "Arial", marginTop: 6 }}>{TYPES.find(t => t.key === selectedType)?.label}</div>
                  <div style={{ fontSize: 10, color: "#4f46e5", fontWeight: 700, fontFamily: "Arial", marginTop: 3 }}>Année Académique 2025-2026</div>
                </div>
                {/* Content preview */}
                <div style={{ fontSize: 12, lineHeight: 1.8 }}>
                  <p style={{ marginBottom: 12 }}>Je soussigné(e), le Directeur Général de <strong>EduManage Institut Supérieur de Formation</strong>, certifie que :</p>
                  <div style={{ background: "#f0f4ff", border: "1px solid #c7d2fe", borderRadius: 8, padding: "14px 18px", margin: "16px 0" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1e3a8a", fontFamily: "Arial" }}>{previewEtu.prenom} {previewEtu.nom}</div>
                    <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", marginTop: 3 }}>{previewEtu.matricule} · {previewEtu.filiere} · {previewEtu.classe}</div>
                  </div>
                  <p style={{ marginBottom: 8 }}>est régulièrement inscrit(e) pour l'année académique <strong>2025-2026</strong> dans notre établissement.</p>
                  <p style={{ fontSize: 11, color: "#6b7280" }}>Ce document est délivré à l'intéressé(e) pour servir et valoir ce que de droit.</p>
                </div>
                {/* Signatures */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 28 }}>
                  {["Le Directeur Académique", "Le Directeur Général"].map((s) => (
                    <div key={s} style={{ borderTop: "1px solid #d1d5db", paddingTop: 8, textAlign: "center" }}>
                      <div style={{ fontSize: 9, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 20, fontFamily: "Arial" }}>{s}</div>
                      <div style={{ fontSize: 9, color: "#9ca3af", borderTop: "1px dashed #d1d5db", paddingTop: 4 }}>Signature & Cachet</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-slate-700 flex-shrink-0 bg-gray-50 dark:bg-slate-800/50 rounded-b-2xl">
              <button onClick={() => setPreviewEtu(null)} className="px-4 py-2 border border-border rounded-xl text-sm hover:bg-muted transition-colors">Fermer</button>
              <button onClick={() => { printCert(previewEtu); setPreviewEtu(null); }} className="flex items-center gap-1.5 px-5 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
                <Printer size={14} /> Imprimer / PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
