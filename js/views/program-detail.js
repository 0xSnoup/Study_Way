/**
 * StudyWay Tunisia - Program Detail View & Modal Formatter
 */

import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { SOURCES } from "../data/sources.js";
import { CONFIG, renderFlag } from "../config.js";
import { ScoringService } from "../services/scoring.js";
import { BudgetService } from "../services/budget.js";
import { Storage } from "../services/storage.js";

export function renderProgramDetail(programId) {
  const p = PROGRAMS.find(prog => prog.id === Number(programId));
  if (!p) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <h2>Formation introuvable</h2>
        <p>La formation demandée n'existe pas ou a été retirée du catalogue.</p>
        <button class="btn btn-primary" onclick="window.app.navigate('search')">Retourner au catalogue</button>
      </div>
    `;
  }

  const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
  const c = COUNTRIES[u.country];
  const profile = Storage.get("profile", null);
  const scoreData = ScoringService.calculateScore(p, profile);
  const budgetObj = BudgetService.calculateProgramBudget(p);
  const daysLeft = BudgetService.getDaysRemaining(p.deadline);
  const favorites = Storage.get("favs", []);
  const isFav = favorites.includes(p.id);
  const compared = (window.app.state.comparedIds || []).includes(p.id);
  const source = SOURCES.find(s => s.id === u.sourceId) || SOURCES[0];
  const currentCurrency = BudgetService.getCurrentCurrency();

  return `
    <div style="margin-bottom: 1.5rem;">
      <button class="btn btn-sm btn-outline" onclick="window.app.navigate('search')">
        ← Retour au catalogue
      </button>
    </div>

    <!-- Header Section -->
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="flex-between">
        <div>
          <span class="flag-pill">${renderFlag(c.code, 18)} ${c.name}</span>
          <span class="tag" style="margin-left: 0.5rem;">${u.city}</span>
          <span class="tag">${u.ranking}</span>
        </div>
        ${scoreData ? `
          <div class="score-badge ${scoreData.isHigh ? 'high' : (scoreData.isMedium ? 'medium' : 'low')}" style="font-size: 1rem; padding: 0.4rem 1rem;">
            🎯 Compatibilité : ${scoreData.score}%
          </div>
        ` : ''}
      </div>

      <h1 style="font-size: 1.85rem; margin: 0.75rem 0 0.25rem;">${escapeHtml(p.name)}</h1>
      <p style="font-size: 1.05rem; font-weight: 600; color: var(--color-primary); margin-bottom: 0.5rem;">
        ${escapeHtml(u.name)} · <span style="color: var(--text-muted); font-weight: 400;">${escapeHtml(p.faculty)}</span>
      </p>

      <div class="row" style="margin-top: 1rem;">
        <button class="btn btn-primary" onclick="window.app.applyToProgram(${p.id})">
          📝 Créer une candidature
        </button>
        <button class="btn btn-outline btn-favorite ${isFav ? 'active' : ''}" onclick="window.app.toggleFavorite(${p.id}); window.app.render();">
          ${isFav ? '❤️ Retirer des favoris' : '🤍 Ajouter aux favoris'}
        </button>
        <button class="btn btn-outline" onclick="window.app.toggleCompare(${p.id}); window.app.render();">
          ${compared ? '✓ Dans le comparateur' : '⚖️ Comparer'}
        </button>
        <button class="btn btn-outline" onclick="window.print()">
          🖨️ Imprimer la fiche
        </button>
      </div>
    </div>

    <!-- 4 Key Grid Cards -->
    <div class="grid grid-2" style="margin-bottom: 1.5rem;">
      <!-- Academic Specs -->
      <div class="card">
        <h3>Caractéristiques académiques</h3>
        <table style="margin-top: 0.5rem;">
          <tr><td><b>Niveau d'études</b></td><td>${p.level}</td></tr>
          <tr><td><b>Domaine d'études</b></td><td>${p.field}</td></tr>
          <tr><td><b>Durée normale</b></td><td>${p.durationYears} an(s)</td></tr>
          <tr><td><b>Langue d'enseignement</b></td><td>${CONFIG.LANGUAGE_NAMES[p.language]} (Exigence : <b>${p.languageReq}</b>)</td></tr>
          <tr>
            <td><b>Frais de scolarité</b></td>
            <td><b>${BudgetService.formatDual(p.feePerYear, p.currency)}</b> / an</td>
          </tr>
        </table>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 0.85rem;">
          ${escapeHtml(p.description)}
        </p>
      </div>

      <!-- Admission & Deadlines -->
      <div class="card">
        <h3>Critères d'admission & Deadlines</h3>
        <table style="margin-top: 0.5rem;">
          <tr>
            <td><b>Moyenne indicative</b></td>
            <td>
              <b style="color: var(--color-primary);">${p.minAverage} / 20</b>
              <div class="input-help">Basé sur le Bac ou la Licence en Tunisie</div>
            </td>
          </tr>
          <tr>
            <td><b>Tests acceptés</b></td>
            <td>${p.tests.map(t => `<span class="tag" style="margin: 2px;">${escapeHtml(t)}</span>`).join('')}</td>
          </tr>
          <tr>
            <td><b>Date limite de dépôt</b></td>
            <td>
              <b>${BudgetService.formatDate(p.deadline)}</b>
              <span class="${daysLeft <= 30 ? 'warn' : 'mu'}" style="margin-left: 0.5rem;">
                (${daysLeft > 0 ? `Il reste ${daysLeft} jours` : 'Session clôturée'})
              </span>
            </td>
          </tr>
          <tr>
            <td><b>Débouchés clés</b></td>
            <td>${p.career.join(', ')}</td>
          </tr>
        </table>

        ${scoreData ? `
          <div class="country-info-box" style="margin-top: 1rem;">
            <b>Détail de votre compatibilité (${scoreData.score}%) :</b>
            <div style="font-size: 0.82rem; margin-top: 0.25rem;">
              Pays : ${scoreData.details.country}/20 · Niveau : ${scoreData.details.level}/15 · Domaine : ${scoreData.details.field}/10 · Moyenne : ${scoreData.details.gpa}/20 · Langue : ${scoreData.details.language}/20 · Budget : ${scoreData.details.budget}/15
            </div>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- Annual Budget Breakdown -->
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="flex-between">
        <h3>Estimation du Budget Annuel Réaliste</h3>
        <div class="currency-toggle">
          <button class="currency-btn ${currentCurrency === 'EUR' ? 'active' : ''}" onclick="window.app.toggleCurrency('EUR')">EUR (€)</button>
          <button class="currency-btn ${currentCurrency === 'TND' ? 'active' : ''}" onclick="window.app.toggleCurrency('TND')">TND (DT)</button>
        </div>
      </div>
      <p class="card-subtitle">
        Calculé pour un étudiant tunisien (frais de scolarité, logement en Cité U / privé, nourriture, transport local, visa et vol Tunis A/R).
      </p>

      <div class="table-responsive" style="margin-top: 1rem;">
        <table>
          <thead>
            <tr>
              <th>Poste de dépense</th>
              <th style="text-align: right;">Montant estimé (${currentCurrency})</th>
              <th style="text-align: right;">Équivalent Dinars (TND)</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(budgetObj.breakdown).map(([item, amount]) => `
              <tr>
                <td>${item}</td>
                <td style="text-align: right;"><b>${BudgetService.format(amount, budgetObj.currency)}</b></td>
                <td style="text-align: right; color: var(--text-muted);">${BudgetService.format(amount, budgetObj.currency, 'TND')}</td>
              </tr>
            `).join('')}
            <tr style="background-color: var(--bg-secondary); font-size: 1.05rem;">
              <td><b>TOTAL ANNUEL ESTIMÉ</b></td>
              <td style="text-align: right; color: var(--color-primary); font-weight: 800;">
                ${BudgetService.format(budgetObj.totalNative, budgetObj.currency)}
              </td>
              <td style="text-align: right; font-weight: 700; color: var(--color-gold);">
                ${BudgetService.format(budgetObj.totalNative, budgetObj.currency, 'TND')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="input-help" style="margin-top: 0.75rem;">
        ℹ️ Les dépenses de séjour peuvent être partiellement financées par un job étudiant légal sur place ou une bourse au mérite.
      </div>
    </div>

    <!-- Documents & Procedure -->
    <div class="grid grid-2" style="margin-bottom: 1.5rem;">
      <div class="card">
        <h3>Dossier de candidature & Documents requis</h3>
        <p class="card-subtitle">Pièces justificatives requises pour les étudiants titulaires de diplômes tunisiens :</p>
        <ul style="padding-left: 1.25rem; margin-top: 0.75rem; font-size: 0.92rem; color: var(--text-secondary); line-height: 1.7;">
          <li><b>Diplôme & relevés :</b> Baccalauréat tunisien et relevés de notes de toutes les années universitaires</li>
          <li><b>Traductions :</b> Traductions assermentées en français / anglais selon la langue du cursus</li>
          <li><b>Test de langue :</b> ${p.tests.join(' ou ')}</li>
          <li><b>Pièces consulaires :</b> Passeport tunisien valide, CV format Europass/Canadien et lettre de motivation</li>
          ${c.specialDocs.map(doc => `<li><b>Spécifique ${c.name} :</b> ${doc}</li>`).join('')}
        </ul>
      </div>

      <div class="card">
        <h3>Procédure de Visa & Séjour (${c.visaType.split('(')[0]})</h3>
        <p class="card-subtitle">Centre de dépôt en Tunisie : <b>${c.appointmentCenter}</b></p>
        <ol class="procedure-steps" style="margin-top: 0.75rem;">
          ${c.steps.slice(0, 5).map(step => `<li>${step}</li>`).join('')}
        </ol>
        <div class="country-info-box" style="margin-top: 0.5rem;">
          <b>Preuve de solvabilité :</b> ${c.financialProof}
        </div>
      </div>
    </div>

    <!-- Official Source & Verification Card -->
    <div class="card" style="background: var(--bg-secondary);">
      <div class="flex-between">
        <div>
          <b>Source institutionnelle de référence :</b>
          <a href="${source.url}" target="_blank" rel="noopener noreferrer" style="font-weight: 600; margin-left: 0.4rem;">
            ${source.name} ↗
          </a>
          <span class="tag" style="margin-left: 0.5rem;">${source.type}</span>
        </div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">
          Dernière vérification : <b>${BudgetService.formatDate(source.verifiedAt)}</b>
        </div>
      </div>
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
