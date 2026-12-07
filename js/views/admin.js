/**
 * StudyWay Tunisia - Admin Dashboard & Sources Verification View
 */

import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { SOURCES } from "../data/sources.js";
import { BudgetService } from "../services/budget.js";
import { Auth } from "../services/auth.js";
import { Storage } from "../services/storage.js";

export function renderAdmin(state) {
  const user = state.user;
  if (!user || user.role !== "admin") {
    return `
      <div class="card" style="text-align: center; padding: 3rem 1.5rem; max-width: 500px; margin: 2rem auto;">
        <h2>Accès Restreint</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Cette section est réservée aux administrateurs de la plateforme StudyWay Tunisie.
        </p>
        <button class="btn btn-primary" onclick="window.app.navigate('auth')">Connexion Administrateur</button>
      </div>
    `;
  }

  const users = Auth.apiMode ? Storage.get("api_users", {}) : Storage.get("users", {});
  const userCount = Object.keys(users).length;
  const verifiedMap = Storage.get("verified_sources", {}) || {};
  const urgentDeadlines = PROGRAMS.filter(p => {
    const days = BudgetService.getDaysRemaining(p.deadline);
    return days > 0 && days <= 90;
  });

  return `
    <div class="flex-between" style="margin-bottom: 1.5rem;">
      <div>
        <h1 style="margin-bottom: 0.25rem;">Espace d'Administration</h1>
        <p class="card-subtitle">
          Supervision des données officielles, traçabilité des sources gouvernementales et métriques globales.
        </p>
      </div>
      <div class="tag" style="background: var(--color-gold-light); color: var(--color-gold); font-weight: 700;">
        🛡️ Rôle : Administrateur Système
      </div>
    </div>

    <!-- Metrics Grid -->
    <div class="grid grid-3" style="margin-bottom: 2rem;">
      <div class="stat-card">
        <div class="stat-value">${userCount}</div>
        <div class="stat-label">Comptes utilisateurs inscrits</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${PROGRAMS.length}</div>
        <div class="stat-label">Formations actives au catalogue</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${UNIVERSITIES.length}</div>
        <div class="stat-label">Universités référencées</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${Object.keys(COUNTRIES).length}</div>
        <div class="stat-label">Pays partenaires (FR, DE, IT, CA, BE)</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" style="color: var(--color-primary);">${SOURCES.length}</div>
        <div class="stat-label">Portails officiels sous surveillance</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" style="color: var(--color-danger);">${urgentDeadlines.length}</div>
        <div class="stat-label">Deadlines proches (&lt; 90 jours)</div>
      </div>
    </div>

    <!-- Official Sources Audit Table -->
    <div class="card" style="margin-bottom: 2rem;">
      <div class="card-header">
        <div>
          <h3 class="card-title">Sources Officielles & Traçabilité Consulaire</h3>
          <p class="card-subtitle">
            Chaque information légale, financière ou visa doit être liée à un portail officiel vérifié régulièrement.
          </p>
        </div>
      </div>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Source & Organisme</th>
              <th>Type d'institution</th>
              <th>Dernière vérification</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${SOURCES.map(source => {
              const lastCheck = verifiedMap[source.id] || source.verifiedAt;
              const isRecent = lastCheck && (new Date() - new Date(lastCheck)) < 1000 * 60 * 60 * 24 * 60; // 60 days

              return `
                <tr>
                  <td>
                    <b style="color: var(--color-primary);">${escapeHtml(source.name)}</b>
                    <div class="input-help">
                      <a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.url} ↗</a>
                    </div>
                  </td>
                  <td><span class="tag">${source.type}</span></td>
                  <td>
                    <b>${BudgetService.formatDate(lastCheck)}</b>
                  </td>
                  <td>
                    <span class="badge ${isRecent ? 'badge-success' : 'badge-warning'}">
                      ${isRecent ? '✓ Conforme & à jour' : '⚠️ Vérification requise'}
                    </span>
                  </td>
                  <td>
                    <button 
                      class="btn btn-sm btn-outline" 
                      onclick="window.app.verifySource('${source.id}')"
                    >
                      Valider aujourd'hui
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Registered Accounts Overview -->
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Comptes Utilisateurs Récents</h3>
          <p class="card-subtitle">Utilisateurs enregistrés dans le navigateur local (Prototype)</p>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Nom complet</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Date de création</th>
            </tr>
          </thead>
          <tbody>
            ${Object.values(users).map(u => `
              <tr>
                <td><b>${escapeHtml(u.name)}</b></td>
                <td>${escapeHtml(u.email)}</td>
                <td><span class="tag">${u.role}</span></td>
                <td>${u.createdAt ? BudgetService.formatDate(u.createdAt) : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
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
