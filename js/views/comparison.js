/**
 * StudyWay Tunisia - Program Comparison Matrix View
 */

import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { CONFIG, renderFlag } from "../config.js";
import { ScoringService } from "../services/scoring.js";
import { BudgetService } from "../services/budget.js";
import { Storage } from "../services/storage.js";

export function renderComparison(state) {
  const comparedIds = state.comparedIds || [];
  const profile = Storage.get("profile", null);
  const currentCurrency = BudgetService.getCurrentCurrency();

  if (comparedIds.length < 2) {
    return `
      <div class="card" style="text-align: center; padding: 3.5rem 1.5rem; max-width: 600px; margin: 2rem auto;">
        <span style="font-size: 3rem;">⚖️</span>
        <h2 style="margin: 1rem 0 0.5rem; border: none;">Comparateur de Formations</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Vous avez actuellement ${comparedIds.length} formation sélectionnée. 
          Veuillez sélectionner au moins <b>2 formations</b> (jusqu'à 4) depuis le catalogue pour afficher la grille comparative détaillée.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window.app.navigate('search')">
          Explorer le catalogue des formations
        </button>
      </div>
    `;
  }

  const comparedPrograms = comparedIds.map(id => PROGRAMS.find(p => p.id === id)).filter(Boolean);

  const rows = [
    {
      label: "Université & Ville",
      render: (p) => {
        const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
        const c = COUNTRIES[u.country];
        return `<b>${escapeHtml(u.name)}</b><br><span style="color: var(--text-muted);">${renderFlag(c.code, 16)} ${u.city}, ${c.name}</span>`;
      }
    },
    {
      label: "Score de compatibilité",
      render: (p) => {
        const scoreData = ScoringService.calculateScore(p, profile);
        if (!scoreData) return `<span class="tag">Profil non renseigné</span>`;
        const cls = scoreData.isHigh ? 'badge-success' : (scoreData.isMedium ? 'badge-warning' : '');
        return `<span class="badge ${cls}" style="font-size: 0.95rem;">🎯 ${scoreData.score}%</span>`;
      }
    },
    {
      label: "Niveau & Domaine",
      render: (p) => `<b>${p.level}</b><br><span class="tag" style="margin-top: 4px;">${p.field}</span>`
    },
    {
      label: "Langue & Niveau exigé",
      render: (p) => `${CONFIG.LANGUAGE_NAMES[p.language]}<br><span class="badge badge-info" style="margin-top: 4px;">${p.languageReq} requis</span>`
    },
    {
      label: "Durée du cursus",
      render: (p) => `${p.durationYears} an(s)`
    },
    {
      label: "Frais de scolarité / an",
      render: (p) => `
        <div style="font-weight: 700; color: var(--color-primary);">${BudgetService.format(p.feePerYear, p.currency)}</div>
        <div class="input-help">${BudgetService.format(p.feePerYear, p.currency, 'TND')}</div>
      `
    },
    {
      label: "Budget annuel total",
      render: (p) => {
        const b = BudgetService.calculateProgramBudget(p);
        return `
          <div style="font-weight: 800; color: var(--color-gold); font-size: 1.05rem;">
            ${BudgetService.format(b.totalNative, b.currency)}
          </div>
          <div class="input-help">≈ ${BudgetService.format(b.totalNative, b.currency, 'TND')}</div>
        `;
      }
    },
    {
      label: "Moyenne indicative tunisienne",
      render: (p) => `<b>${p.minAverage} / 20</b><br><span class="input-help">Bac / Licence</span>`
    },
    {
      label: "Tests exigés",
      render: (p) => p.tests.map(t => `<div style="font-size: 0.85rem;">• ${escapeHtml(t)}</div>`).join('')
    },
    {
      label: "Date limite (Deadline)",
      render: (p) => {
        const days = BudgetService.getDaysRemaining(p.deadline);
        return `
          <b>${BudgetService.formatDate(p.deadline)}</b><br>
          <span class="${days <= 30 ? 'warn' : 'mu'}" style="font-size: 0.82rem;">
            ${days > 0 ? `J-${days}` : 'Session passée'}
          </span>
        `;
      }
    },
    {
      label: "Centre de visa en Tunisie",
      render: (p) => {
        const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
        const c = COUNTRIES[u.country];
        return `<b>${c.appointmentCenter.split('(')[0]}</b><br><span class="input-help">${c.visaType.split('(')[0]}</span>`;
      }
    },
    {
      label: "Actions",
      render: (p) => `
        <div class="row" style="flex-direction: column; align-items: stretch; gap: 0.4rem;">
          <button class="btn btn-sm btn-primary" onclick="window.app.showProgramDetail(${p.id})">
            Fiche complète
          </button>
          <button class="btn btn-sm btn-outline" onclick="window.app.applyToProgram(${p.id})">
            Candidater
          </button>
        </div>
      `
    }
  ];

  return `
    <div class="flex-between" style="margin-bottom: 1.25rem;">
      <div>
        <h1 style="margin-bottom: 0.25rem;">Comparateur de Formations</h1>
        <p class="card-subtitle">
          Analyse comparative multi-critères : critères académiques, financiers, linguistiques et visas.
        </p>
      </div>
      <div class="row">
        <button class="btn btn-sm btn-outline" onclick="window.app.clearComparison()">
          Vider le comparateur
        </button>
        <button class="btn btn-sm btn-primary" onclick="window.app.navigate('search')">
          + Ajouter une formation
        </button>
      </div>
    </div>

    <div class="comparison-table-wrapper">
      <table class="comparison-table">
        <thead>
          <tr>
            <th>Critères</th>
            ${comparedPrograms.map(p => `
              <th>
                <div class="flex-between" style="align-items: flex-start;">
                  <span style="font-size: 1rem; font-weight: 700; color: var(--text-primary);">
                    ${escapeHtml(p.name)}
                  </span>
                  <button 
                    class="btn btn-sm btn-outline" 
                    style="padding: 2px 7px; margin-left: 0.5rem;"
                    onclick="window.app.toggleCompare(${p.id})"
                    title="Retirer cette formation"
                  >
                    ✕
                  </button>
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(row => `
            <tr>
              <td>${row.label}</td>
              ${comparedPrograms.map(p => `<td>${row.render(p)}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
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
