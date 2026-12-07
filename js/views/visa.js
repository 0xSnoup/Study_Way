/**
 * StudyWay Tunisia - Visa & Administrative Procedures View
 */

import { renderFlag } from "../config.js";
import { COUNTRIES } from "../data/countries.js";
import { SOURCES } from "../data/sources.js";
import { BudgetService } from "../services/budget.js";

export function renderVisa(state) {
  const selectedCountry = state.activeVisaCountry || "FR";
  const c = COUNTRIES[selectedCountry] || COUNTRIES.FR;
  const source = SOURCES.find(s => s.id === c.sourceId) || SOURCES[0];

  return `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin-bottom: 0.25rem;">Visas, Procédures Consulaires & Finances</h1>
      <p class="card-subtitle">
        Guides officiels des démarches administratives pour les étudiants et diplômés tunisiens préparant leur départ.
      </p>
    </div>

    <!-- Country Selector Tabs -->
    <div class="tabs" style="margin-bottom: 1.5rem;">
      ${Object.entries(COUNTRIES).map(([code, item]) => `
        <button 
          class="tab-btn ${selectedCountry === code ? 'active' : ''}" 
          onclick="window.app.setActiveVisaCountry('${code}')"
        >
          ${renderFlag(item.code, 18)} ${item.name}
        </button>
      `).join('')}
    </div>

    <!-- Active Country Guide -->
    <div class="country-card">
      <div class="country-header">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          ${renderFlag(c.code, 38)}
          <div>
            <span style="font-size: 1.6rem; font-weight: 700; color: var(--color-primary);">${c.name}</span>
            <div class="card-subtitle" style="margin-top: 0.15rem;">
              Type de visa : <b>${c.visaType}</b>
            </div>
          </div>
        </div>
        <div style="text-align: right;">
          <span class="tag" style="font-size: 0.85rem; padding: 0.3rem 0.8rem;">
            Dépôt : <b>${c.appointmentCenter}</b>
          </span>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-3" style="margin: 1.25rem 0;">
        <div class="card" style="background: var(--bg-secondary);">
          <span class="input-help">Coût de vie mensuel moyen</span>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-top: 0.25rem;">
            ≈ ${BudgetService.format(c.livingCostPerMonth, c.currency)} / mois
          </div>
          <div class="input-help">Environ ${BudgetService.format(c.livingCostPerMonth, c.currency, 'TND')}</div>
        </div>

        <div class="card" style="background: var(--bg-secondary);">
          <span class="input-help">Frais consulaires & dossier</span>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-top: 0.25rem;">
            ${BudgetService.format(c.visaFee, c.currency)}
          </div>
          <div class="input-help">Frais légaux de visa d'études</div>
        </div>

        <div class="card" style="background: var(--bg-secondary);">
          <span class="input-help">Droit au travail étudiant</span>
          <div style="font-size: 0.95rem; font-weight: 600; color: var(--color-primary); margin-top: 0.25rem;">
            ${c.workRights}
          </div>
        </div>
      </div>

      <!-- Step by Step Procedure -->
      <h3>Procédure officielle étape par étape</h3>
      <ol class="procedure-steps">
        ${c.steps.map(step => `<li>${step}</li>`).join('')}
      </ol>

      <!-- Financial Requirements & Blocked Accounts -->
      <div class="card" style="margin: 1.5rem 0; border-left: 4px solid var(--color-gold);">
        <h3 style="color: var(--color-gold); margin-bottom: 0.5rem;">
          💰 Justificatifs financiers & Compte bloqué (Obligation consulaire)
        </h3>
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6;">
          ${c.financialProof}
        </p>
        <div class="alert alert-warning" style="margin-top: 0.75rem; margin-bottom: 0;">
          <span>ℹ️</span>
          <div>
            <b>Réglementation BCT (Banque Centrale de Tunisie) :</b> 
            Les étudiants acceptés dans un établissement d'enseignement supérieur étranger agréé peuvent bénéficier du transfert d'allocations pour études à l'étranger. Renseignez-vous auprès de votre banque pour l'ouverture du dossier de transfert.
          </div>
        </div>
      </div>

      <!-- Scholarships & Special Docs -->
      <div class="grid grid-2" style="margin-top: 1.5rem;">
        <div class="card">
          <h4>Bourses & Aides accessibles</h4>
          <p style="font-size: 0.9rem; color: var(--text-secondary);">
            ${c.scholarships}
          </p>
        </div>

        <div class="card">
          <h4>Documents spécifiques exigés</h4>
          <ul style="padding-left: 1.25rem; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.6;">
            ${c.specialDocs.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Official Source Reference -->
      <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
        <div style="font-size: 0.85rem; color: var(--text-muted);">
          Portail officiel : 
          <a href="${source.url}" target="_blank" rel="noopener noreferrer" style="font-weight: 600;">
            ${source.name} (${source.type}) ↗
          </a>
        </div>
        <div style="font-size: 0.82rem; color: var(--text-muted);">
          Dernière vérification de conformité : <b>${BudgetService.formatDate(source.verifiedAt)}</b>
        </div>
      </div>
    </div>
  `;
}
