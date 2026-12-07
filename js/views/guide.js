/**
 * StudyWay Tunisia - Student Guide, Timeline, FAQ & Glossary View
 */

import { ROADMAP, FAQ_ITEMS, GLOSSARY } from "../data/guide-data.js";

export function renderGuide() {
  return `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin-bottom: 0.25rem;">Guide Complet de l'Étudiant Tunisien</h1>
      <p class="card-subtitle">
        Calendrier type, questions fréquentes, formalités d'authentification des diplômes et lexique administratif.
      </p>
    </div>

    <!-- Timeline / Roadmap Section -->
    <h2>Calendrier chronologique type (18 mois avant la rentrée)</h2>
    <div class="grid grid-3" style="margin-bottom: 2.5rem;">
      ${ROADMAP.map((step) => `
        <div class="card step-card card-hover">
          <div class="step-number">ÉTAPE ${step.step} · ${step.timeframe}</div>
          <h3 class="card-title" style="font-size: 1.1rem;">${step.title}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem;">${step.description}</p>
          <div class="country-info-box" style="margin: 0; font-size: 0.82rem;">
            <b>Recommandation :</b> ${step.tips}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Legalization Circuit in Tunisia Box -->
    <div class="card" style="margin-bottom: 2.5rem; background: var(--bg-secondary); border-left: 4px solid var(--color-primary);">
      <h3 style="margin-bottom: 0.5rem;">📜 Circuit de légalisation des diplômes en Tunisie</h3>
      <p class="card-subtitle">
        Avant de déposer votre dossier consulaire ou votre inscription universitaire, vos diplômes et relevés de notes tunisiens doivent suivre la chaîne d'authentification légale :
      </p>
      <div class="grid grid-4" style="margin-top: 1rem;">
        <div class="card">
          <div class="tag">1. Municipalité (Baladiya)</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Copies certifiées conformes aux originaux de vos diplômes et relevés.</p>
        </div>
        <div class="card">
          <div class="tag">2. Ministère Tutelle</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Direction des examens (Bac) ou Ministère de l'Enseignement Supérieur (Avenue de France, Tunis).</p>
        </div>
        <div class="card">
          <div class="tag">3. Affaires Étrangères</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Service de légalisation du Ministère des Affaires Étrangères (Le Belvédère, Tunis).</p>
        </div>
        <div class="card">
          <div class="tag">4. Traduction assermentée</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Traducteur assermenté inscrit près les tribunaux tunisiens (français, anglais, allemand ou italien).</p>
        </div>
      </div>
    </div>

    <!-- Interactive FAQ Section -->
    <h2>Questions fréquentes (FAQ)</h2>
    <div style="margin-bottom: 2.5rem;">
      ${FAQ_ITEMS.map((item, index) => `
        <details class="faq-details" ${index === 0 ? 'open' : ''}>
          <summary class="faq-summary">
            <span>${item.q}</span>
            <span style="color: var(--text-muted); font-size: 1.1rem;">▾</span>
          </summary>
          <div class="faq-content">
            ${item.a}
          </div>
        </details>
      `).join('')}
    </div>

    <!-- Administrative Glossary Section -->
    <h2>Glossaire des termes administratifs</h2>
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th style="min-width: 180px;">Terme / Acronyme</th>
            <th style="min-width: 110px;">Pays / Contexte</th>
            <th>Définition & Rôle pour le candidat tunisien</th>
          </tr>
        </thead>
        <tbody>
          ${GLOSSARY.map((g) => `
            <tr>
              <td><b style="color: var(--color-primary);">${g.term}</b></td>
              <td><span class="tag">${g.country}</span></td>
              <td style="font-size: 0.92rem; color: var(--text-secondary);">${g.definition}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}
