/**
 * StudyWay Tunisia - Conseiller IA (plan d'orientation personnalisé)
 * Présélection locale (scoring) + analyse Grok via /api/chat (mode "advisor").
 */
import { Storage } from "../services/storage.js";
import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { ScoringService } from "../services/scoring.js";

function advEsc(s) {
  return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function advUni(p) { return UNIVERSITIES.find(u => u.id === p.universityId) || {}; }
function advTop(profile, n) {
  return PROGRAMS.map(p => ({ p, s: Math.round(ScoringService.calculateScore(p, profile).score) }))
    .sort((a, b) => b.s - a.s).slice(0, n);
}

export function renderAdvisor() {
  const pr = Storage.get("profile", {}) || {};
  const has = pr.level || pr.average;
  return `
    <div style="margin-bottom:1.5rem;">
      <h1 style="margin-bottom:.25rem;">Conseiller IA</h1>
      <p class="card-subtitle">Un plan d'orientation personnalisé à partir de votre profil : formations adaptées, points faibles, budget et prochaines étapes.</p>
    </div>
    <div class="card" style="padding:1.25rem;margin-bottom:1rem;">
      <h3 style="margin-top:0;">Votre profil</h3>
      ${has ? `<p>Diplôme : <b>${advEsc(pr.diploma || "—")}</b> · Moyenne : <b>${advEsc(pr.average || "—")}/20</b> · Niveau visé : <b>${advEsc(pr.level || "—")}</b> · Domaine : <b>${advEsc(pr.field || "—")}</b> · Budget : <b>${advEsc(pr.budgetEur || "—")} €/an</b></p>
        <button class="btn btn-sm btn-outline" onclick="window.app.navigate('dash')">Modifier mon profil</button>`
        : `<p>Votre profil est vide. Complétez-le pour obtenir un plan pertinent.</p><button class="btn btn-primary" onclick="window.app.navigate('dash')">Compléter mon profil</button>`}
      <h3>Votre question ou votre projet (facultatif)</h3>
      <textarea id="adv-q" rows="3" maxlength="500" style="width:100%;padding:.6rem;border-radius:8px;border:1px solid var(--border-color,#cbd5e1);" placeholder="Ex : je veux faire un master en IA, j'ai un budget limité, quel pays choisir ?"></textarea>
      <div style="margin-top:.75rem;"><button class="btn btn-primary" onclick="window.runAdvisor()">Obtenir mon plan</button></div>
    </div>
    <div id="adv-out"></div>`;
}

window.runAdvisor = async function () {
  const pr = Storage.get("profile", {}) || {};
  const out = document.getElementById("adv-out");
  if (!out) return;
  const q = (document.getElementById("adv-q")?.value || "").slice(0, 500);
  const top = advTop(pr, 5);
  out.innerHTML = `<div class="card" style="padding:1.25rem;margin-bottom:1rem;"><h3 style="margin-top:0;">Présélection automatique</h3>
    ${top.map(({ p, s }) => `<div style="padding:.5rem 0;border-bottom:1px solid var(--border-color,#e2e8f0);">
      <b>${advEsc(p.name)}</b> — ${advEsc(advUni(p).name)} (${advEsc(COUNTRIES[advUni(p).country]?.name || "")})
      <span style="float:right;font-weight:700;">${s}%</span><br>
      <small>Deadline ${advEsc(p.deadline)} · ${advEsc(p.feePerYear)} ${advEsc(p.currency || "EUR")}/an</small>
      <button class="btn btn-sm btn-outline" style="margin-left:.5rem;" onclick="window.app.showProgramDetail(${p.id})">Voir</button></div>`).join("")}
    <p style="font-size:.8rem;margin-bottom:0;">Score indicatif, sans garantie d'admission.</p></div>
    <div class="card" id="adv-ai" style="padding:1.25rem;">⏳ Analyse IA en cours…</div>`;
  const ai = document.getElementById("adv-ai");
  const ctx = Object.values(COUNTRIES).map(c =>
    `${c.name}${c.needsVerification ? " [NON CONFIRMÉ]" : ""} | ressources: ${c.financialProof} | travail: ${c.workRights} | bourses: ${c.scholarships}`).join("\n")
    + "\nFORMATIONS PRÉSÉLECTIONNÉES:\n"
    + top.map(({ p, s }) => `${p.name} | ${advUni(p).name} | score ${s}% | frais ${p.feePerYear} ${p.currency} | deadline ${p.deadline} | langue ${p.language} ${p.languageReq} | moyenne min ${p.minAverage}`).join("\n");
  try {
    const r = await fetch("/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "advisor", context: ctx,
        messages: [{ role: "user", content: "Profil de l'étudiant : " + JSON.stringify(pr) + "\nQuestion : " + (q || "Établis mon plan d'orientation.") }] })
    });
    if (!r.ok) throw new Error("http " + r.status);
    const d = await r.json();
    ai.innerHTML = `<h3 style="margin-top:0;">Plan du Conseiller IA</h3>` +
      advEsc(d.reply).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  } catch (e) {
    ai.innerHTML = `<b>Analyse IA indisponible.</b> Lancez <code>node server.js</code> avec une clé dans <code>.env</code> (voir .env.example). La présélection automatique ci-dessus reste valable.`;
  }
};
