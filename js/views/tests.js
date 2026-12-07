/**
 * StudyWay Tunisia - Language Tests & Certification Centers View
 */

import { renderFlag, replaceFlagsInHtml } from "../config.js";
import { TESTS } from "../data/tests.js";

export function renderTests() {
  return `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin-bottom: 0.25rem;">Tests de Langues & Examens d'Aptitude</h1>
      <p class="card-subtitle">
        Certifications acceptées par les universités internationales, centres d'examen agréés en Tunisie et tarifs indicatifs en Dinars Tunisiens (TND).
      </p>
    </div>

    <!-- Overview Cards Grid -->
    <div class="grid grid-3" style="margin-bottom: 2rem;">
      <div class="card" style="border-top: 4px solid var(--color-primary);">
        <div class="badge badge-info" style="margin-bottom: 0.5rem;">Français ${renderFlag("FR", 16)} ${renderFlag("CA", 16)} ${renderFlag("BE", 16)}</div>
        <h3 style="font-size: 1.1rem;">TCF, DELF & TEF</h3>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">
          Indispensables pour Campus France Tunisie et les universités québécoises. Sessions régulières à l'Institut Français de Tunisie (Tunis, Sousse, Sfax).
        </p>
      </div>

      <div class="card" style="border-top: 4px solid var(--brand-gold);">
        <div class="badge badge-info" style="margin-bottom: 0.5rem;">Anglais ${renderFlag("GB", 16)} ${renderFlag("US", 16)} ${renderFlag("CA", 16)} ${renderFlag("DE", 16)} ${renderFlag("IT", 16)}</div>
        <h3 style="font-size: 1.1rem;">IELTS Academic & TOEFL iBT</h3>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">
          Requis pour tous les cursus 100% en anglais. Examens organisés par le British Council (Berges du Lac) et Amideast (Cité El Khadra).
        </p>
      </div>

      <div class="card" style="border-top: 4px solid #b45309;">
        <div class="badge badge-warning" style="margin-bottom: 0.5rem;">Allemand ${renderFlag("DE", 16)} ${renderFlag("AT", 16)}</div>
        <h3 style="font-size: 1.1rem;">TestDaF & Goethe-Zertifikat</h3>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">
          Exigés pour les universités allemandes germanophones (C1/TDN 4). Préparation et sessions officielles au Goethe-Institut Tunis (Lafayette).
        </p>
      </div>
    </div>

    <!-- Tests Detailed Table -->
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th style="min-width: 170px;">Examen / Test</th>
            <th>Langue & Validité</th>
            <th style="min-width: 200px;">Centres de passation en Tunisie</th>
            <th>Niveau requis usuel</th>
            <th style="min-width: 130px;">Tarif indicatif</th>
            <th>Lien d'inscription</th>
          </tr>
        </thead>
        <tbody>
          ${TESTS.map(t => `
            <tr>
              <td>
                <b style="color: var(--color-primary);">${escapeHtml(t.name)}</b>
                <div class="input-help" style="margin-top: 3px;">
                  Destinations : ${replaceFlagsInHtml(t.targetCountries.join(', '))}
                </div>
              </td>
              <td>
                <span class="tag">${t.category}</span>
                <div class="input-help">Validité : <b>${t.validity}</b></div>
              </td>
              <td>
                <b>${escapeHtml(t.centersTunisia)}</b>
                <div class="input-help" style="color: var(--color-gold);">${escapeHtml(t.bookingAdvice)}</div>
              </td>
              <td>
                <span class="badge badge-info">${t.requiredLevel}</span>
              </td>
              <td>
                <b style="color: var(--color-primary);">${t.approxCostTnd}</b>
              </td>
              <td>
                <a href="${t.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
                  S'inscrire ↗
                </a>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- Advice Banner -->
    <div class="card" style="margin-top: 2rem; background: var(--bg-secondary); border-left: 4px solid var(--color-primary);">
      <h3 style="margin-bottom: 0.4rem;">💡 Conseils pratiques pour les candidats tunisiens</h3>
      <ul style="padding-left: 1.25rem; font-size: 0.92rem; color: var(--text-secondary); line-height: 1.7;">
        <li><b>Anticipation :</b> Inscrivez-vous au moins 2 à 3 mois avant la date limite de votre premier dossier pour anticiper les délais de correction et l'envoi de l'attestation papier.</li>
        <li><b>Équivalences :</b> Le DELF B2 est valable à vie, alors que le TCF a une validité de 2 ans. Si vous préparez votre projet sur plusieurs années, le DELF peut être plus avantageux.</li>
        <li><b>Préparation :</b> Utilisez les plateformes gratuites de préparation comme TV5Monde, RFI Savoirs (pour le TCF) et Road to IELTS (British Council).</li>
      </ul>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}
