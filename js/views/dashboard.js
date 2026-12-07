/**
 * StudyWay Tunisia - Student Dashboard View (Profile, Tracker, Checklist & Budget)
 */

import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { CONFIG, renderFlag } from "../config.js";
import { BudgetService } from "../services/budget.js";
import { Storage } from "../services/storage.js";
import { Toast } from "../components/toast.js";

export function renderDashboard(state) {
  const user = state.user;
  if (!user) {
    return `
      <div class="card" style="text-align: center; padding: 3rem 1.5rem; max-width: 500px; margin: 2rem auto;">
        <h2>Espace Étudiant</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Connectez-vous pour accéder à votre espace personnalisé, suivre vos candidatures, calculer vos scores et gérer votre checklist.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window.app.navigate('auth')">Se connecter / S'inscrire</button>
      </div>
    `;
  }

  const activeTab = state.activeDashTab || "profil";
  const favorites = Storage.get("favs", []);
  const applications = Storage.get("apps", []);
  const allProgramIds = [...new Set([...favorites, ...applications.map(a => a.programId)])];
  const upcomingDeadlines = allProgramIds
    .map(id => PROGRAMS.find(p => p.id === id))
    .filter(Boolean)
    .map(p => ({ program: p, days: BudgetService.getDaysRemaining(p.deadline) }))
    .filter(item => item.days >= 0);

  const closestDeadlineDays = upcomingDeadlines.length > 0
    ? Math.min(...upcomingDeadlines.map(i => i.days))
    : null;

  return `
    <!-- Dashboard Header -->
    <div class="dash-header">
      <div>
        <h1 style="margin-bottom: 0.25rem;">Bienvenue, ${escapeHtml(user.name)}</h1>
        <p class="card-subtitle">
          Espace de pilotage personnalisé pour vos démarches d'études à l'étranger.
        </p>
      </div>
      <div class="row">
        <button class="btn btn-sm btn-outline" onclick="window.app.exportBackup()">
          💾 Exporter mes données
        </button>
        <button class="btn btn-sm btn-outline" onclick="window.app.logout()">
          Déconnexion
        </button>
      </div>
    </div>

    <!-- Quick Stats Cards Grid -->
    <div class="grid grid-3" style="margin-bottom: 1.5rem;">
      <div class="stat-card" style="cursor: pointer;" onclick="window.app.setDashTab('favs')">
        <div class="stat-value">${favorites.length}</div>
        <div class="stat-label">Formations favorites</div>
      </div>
      <div class="stat-card" style="cursor: pointer;" onclick="window.app.setDashTab('apps')">
        <div class="stat-value">${applications.length}</div>
        <div class="stat-label">Candidatures en cours</div>
      </div>
      <div class="stat-card" style="cursor: pointer;" onclick="window.app.setDashTab('dl')">
        <div class="stat-value" style="color: ${closestDeadlineDays && closestDeadlineDays <= 30 ? 'var(--color-danger)' : 'var(--color-primary)'};">
          ${closestDeadlineDays !== null ? `${closestDeadlineDays} j` : '—'}
        </div>
        <div class="stat-label">Prochaine deadline d'admission</div>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="tabs">
      <button class="tab-btn ${activeTab === 'profil' ? 'active' : ''}" onclick="window.app.setDashTab('profil')">
        👤 Profil & Notes
      </button>
      <button class="tab-btn ${activeTab === 'favs' ? 'active' : ''}" onclick="window.app.setDashTab('favs')">
        ❤️ Favoris (${favorites.length})
      </button>
      <button class="tab-btn ${activeTab === 'apps' ? 'active' : ''}" onclick="window.app.setDashTab('apps')">
        📁 Candidatures (${applications.length})
      </button>
      <button class="tab-btn ${activeTab === 'dl' ? 'active' : ''}" onclick="window.app.setDashTab('dl')">
        ⏰ Deadlines (${upcomingDeadlines.length})
      </button>
      <button class="tab-btn ${activeTab === 'check' ? 'active' : ''}" onclick="window.app.setDashTab('check')">
        ✅ Checklist Documents
      </button>
      <button class="tab-btn ${activeTab === 'bud' ? 'active' : ''}" onclick="window.app.setDashTab('bud')">
        💶 Simulateur Budget
      </button>
      <button class="tab-btn ${activeTab === 'notif' ? 'active' : ''}" onclick="window.app.setDashTab('notif')">
        🔔 Alertes & Rappels
      </button>
    </div>

    <!-- Active Tab Content -->
    ${renderActiveTabContent(activeTab, state, allProgramIds, favorites, applications)}
  `;
}

function renderActiveTabContent(tab, state, allProgramIds, favorites, applications) {
  switch (tab) {
    case "profil": return renderTabProfile();
    case "favs": return renderTabFavorites(favorites);
    case "apps": return renderTabApplications(applications);
    case "dl": return renderTabDeadlines(allProgramIds);
    case "check": return renderTabChecklist(allProgramIds);
    case "bud": return renderTabBudget(allProgramIds);
    case "notif": return renderTabNotifications(allProgramIds, applications);
    default: return renderTabProfile();
  }
}

// 1. Profile Tab
function renderTabProfile() {
  const p = Storage.get("profile", {}) || {};

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Profil Académique & Préférences</h3>
          <p class="card-subtitle">Ces critères sont utilisés pour calculer instantanément votre score de compatibilité.</p>
        </div>
      </div>

      <form id="profile-form" onsubmit="window.app.saveProfile(event)">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Diplôme actuel / Niveau</label>
            <input type="text" id="p-dip" value="${escapeHtml(p.diploma || '')}" placeholder="Baccalauréat, Licence FST, Prépa...">
          </div>

          <div class="form-group">
            <label class="form-label">Spécialité / Filière</label>
            <input type="text" id="p-spe" value="${escapeHtml(p.specialty || '')}" placeholder="Informatique, Électronique, Gestion...">
          </div>

          <div class="form-group">
            <label class="form-label">Moyenne générale (/20 en Tunisie)</label>
            <input type="number" id="p-avg" step="0.1" min="0" max="20" value="${p.average || ''}" placeholder="Ex: 14.2">
            <span class="input-help">Moyenne au Bac ou moyenne des années de Licence</span>
          </div>

          <div class="form-group">
            <label class="form-label">Niveau d'études visé</label>
            <select id="p-lvl">
              <option value="">Sélectionnez un niveau</option>
              ${CONFIG.STUDY_LEVELS.map(l => `<option value="${l}" ${p.level === l ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Domaine de prédilection</label>
            <select id="p-fld">
              <option value="">Indifférent</option>
              ${CONFIG.FIELDS_OF_STUDY.map(f => `<option value="${f}" ${p.field === f ? 'selected' : ''}>${f}</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Budget annuel total envisagé (€)</label>
            <input type="number" id="p-bud" step="500" value="${p.budgetEur || ''}" placeholder="Ex: 12000">
            <span class="input-help">≈ ${(p.budgetEur ? BudgetService.convert(p.budgetEur, 'EUR', 'TND').toLocaleString('fr-FR') : '0')} DT</span>
          </div>
        </div>

        <h4 style="margin: 1.5rem 0 0.75rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
          Niveaux de langues maîtrisés (Cadre Européen CECRL)
        </h4>
        <div class="form-grid">
          ${Object.entries(CONFIG.LANGUAGE_NAMES).map(([code, name]) => `
            <div class="form-group">
              <label class="form-label">${name}</label>
              <select id="p-lang-${code}">
                <option value="">Non évalué / Débutant</option>
                ${CONFIG.LANGUAGE_LEVELS.map(lvl => `
                  <option value="${lvl}" ${p.languages?.[code] === lvl ? 'selected' : ''}>${lvl}</option>
                `).join('')}
              </select>
            </div>
          `).join('')}
        </div>

        <h4 style="margin: 1.5rem 0 0.75rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
          Pays de destination souhaités
        </h4>
        <div class="row" style="gap: 1.5rem; margin-bottom: 1.5rem;">
          ${Object.entries(COUNTRIES).map(([code, c]) => `
            <label class="checkbox-label">
              <input type="checkbox" name="pref_countries" value="${code}" ${p.preferredCountries?.includes(code) ? 'checked' : ''}>
              <span>${renderFlag(c.code, 18)} ${c.name}</span>
            </label>
          `).join('')}
        </div>

        <button type="submit" class="btn btn-primary btn-lg">
          💾 Enregistrer mon profil & recalculer les scores
        </button>
      </form>
    </div>
  `;
}

// 2. Favorites Tab
function renderTabFavorites(favorites) {
  if (!favorites.length) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted); margin-bottom: 1rem;">Vous n'avez pas encore de formations favorites.</p>
        <button class="btn btn-primary" onclick="window.app.navigate('search')">Explorer les formations</button>
      </div>
    `;
  }

  const progs = favorites.map(id => PROGRAMS.find(p => p.id === id)).filter(Boolean);

  return `
    <div class="grid">
      ${progs.map(p => {
        const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
        const c = COUNTRIES[u.country];
        return `
          <div class="card">
            <div class="card-header">
              <span class="flag-pill">${renderFlag(c.code, 18)} ${c.name}</span>
              <span class="tag">${u.city}</span>
            </div>
            <h3 class="card-title">${escapeHtml(p.name)}</h3>
            <p class="card-subtitle">${escapeHtml(u.name)}</p>
            <div class="program-card-badges">
              <span class="tag">${p.level}</span>
              <span class="tag">${BudgetService.format(p.feePerYear, p.currency)}/an</span>
            </div>
            <div class="card-footer">
              <button class="btn btn-sm btn-primary" onclick="window.app.showProgramDetail(${p.id})">Voir</button>
              <button class="btn btn-sm btn-outline" onclick="window.app.applyToProgram(${p.id})">Candidater</button>
              <button class="btn btn-sm btn-outline" onclick="window.app.toggleFavorite(${p.id}); window.app.render();">Retirer</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// 3. Applications Tracker Tab
function renderTabApplications(applications) {
  if (!applications.length) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted); margin-bottom: 1rem;">
          Aucune candidature en cours. Ouvrez une formation dans le catalogue et cliquez sur « Créer une candidature ».
        </p>
        <button class="btn btn-primary" onclick="window.app.navigate('search')">Trouver une formation</button>
      </div>
    `;
  }

  return `
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th>Formation & Établissement</th>
            <th>Statut de la démarche</th>
            <th>Deadline</th>
            <th>Notes / Suivi</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${applications.map((app, index) => {
            const p = PROGRAMS.find(prog => prog.id === app.programId);
            if (!p) return '';
            const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
            const c = COUNTRIES[u.country];
            const daysLeft = BudgetService.getDaysRemaining(p.deadline);

            return `
              <tr>
                <td>
                  <b style="color: var(--color-primary);">${escapeHtml(p.name)}</b>
                  <div class="card-subtitle">${renderFlag(c.code, 16)} ${escapeHtml(u.name)} (${u.city})</div>
                </td>
                <td>
                  <select 
                    style="font-size: 0.85rem; padding: 0.35rem 0.6rem;" 
                    onchange="window.app.updateAppStatus(${index}, this.value)"
                  >
                    ${CONFIG.APPLICATION_STATUSES.map(s => `
                      <option value="${s}" ${app.status === s ? 'selected' : ''}>${s}</option>
                    `).join('')}
                  </select>
                </td>
                <td>
                  <b>${BudgetService.formatDate(p.deadline)}</b>
                  <div class="input-help ${daysLeft <= 30 ? 'warn' : ''}">
                    ${daysLeft > 0 ? `J-${daysLeft}` : 'Passée'}
                  </div>
                </td>
                <td>
                  <input 
                    type="text" 
                    placeholder="Ajouter une note..."
                    value="${escapeHtml(app.notes || '')}"
                    style="font-size: 0.85rem; padding: 0.35rem 0.6rem;"
                    onblur="window.app.updateAppNotes(${index}, this.value)"
                  >
                </td>
                <td>
                  <div class="row">
                    <button class="btn btn-sm btn-outline" onclick="window.app.showProgramDetail(${p.id})">Fiche</button>
                    <button class="btn btn-sm btn-danger" onclick="window.app.deleteApp(${index})">Supprimer</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// 4. Deadlines Tab
function renderTabDeadlines(allProgramIds) {
  const progs = allProgramIds
    .map(id => PROGRAMS.find(p => p.id === id))
    .filter(Boolean)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  if (!progs.length) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted);">Ajoutez des formations à vos favoris ou candidatures pour suivre leurs échéances.</p>
      </div>
    `;
  }

  return `
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th>Date limite</th>
            <th>Formation & Université</th>
            <th>Compte à rebours</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${progs.map(p => {
            const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
            const c = COUNTRIES[u.country];
            const days = BudgetService.getDaysRemaining(p.deadline);

            return `
              <tr>
                <td><b>${BudgetService.formatDate(p.deadline)}</b></td>
                <td>
                  <b>${escapeHtml(p.name)}</b>
                  <div class="card-subtitle">${renderFlag(c.code, 16)} ${escapeHtml(u.name)} (${u.city})</div>
                </td>
                <td>
                  <span class="badge ${days <= 30 ? 'badge-danger' : 'badge-info'}" style="font-size: 0.9rem;">
                    ${days > 0 ? `⏰ J-${days}` : 'Session expirée'}
                  </span>
                </td>
                <td>
                  <button class="btn btn-sm btn-outline" onclick="window.app.showProgramDetail(${p.id})">Voir détails</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// 5. Checklist Tab
function renderTabChecklist(allProgramIds) {
  const involvedCountries = [...new Set(allProgramIds.map(id => {
    const p = PROGRAMS.find(prog => prog.id === id);
    if (!p) return null;
    const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
    return u ? u.country : null;
  }).filter(Boolean))];

  if (!involvedCountries.length) involvedCountries.push("FR");

  const checkedDocs = Storage.get("checked_docs", {}) || {};

  return `
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="flex-between">
        <div>
          <h3>Checklist des Documents Requis</h3>
          <p class="card-subtitle">Cochez les pièces justificatives au fur et à mesure de leur obtention.</p>
        </div>
        <button class="btn btn-sm btn-outline" onclick="window.print()">🖨️ Imprimer la checklist</button>
      </div>
    </div>

    <!-- Common Docs for Tunisian Candidates -->
    <div class="card checklist-group">
      <h4>📑 Documents Communs (Tous pays)</h4>
      <div style="margin-top: 0.75rem;">
        ${CONFIG.COMMON_DOCS.map((doc, idx) => {
          const key = `common_${idx}`;
          const isDone = Boolean(checkedDocs[key]);
          return `
            <div class="checklist-item ${isDone ? 'done' : ''}">
              <label class="checkbox-label" style="flex: 1;">
                <input type="checkbox" ${isDone ? 'checked' : ''} onchange="window.app.toggleChecklistDoc('${key}', this.checked)">
                <span>${doc}</span>
              </label>
              ${isDone ? '<span class="badge badge-success">Prêt</span>' : '<span class="tag">À préparer</span>'}
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Country-Specific Docs -->
    ${involvedCountries.map(code => {
      const c = COUNTRIES[code];
      return `
        <div class="card checklist-group" style="margin-top: 1.5rem;">
          <h4>${renderFlag(c.code, 22)} Pièces Spécifiques pour ${c.name} (${c.visaType.split('(')[0]})</h4>
          <div style="margin-top: 0.75rem;">
            ${c.specialDocs.map((doc, idx) => {
              const key = `country_${code}_${idx}`;
              const isDone = Boolean(checkedDocs[key]);
              return `
                <div class="checklist-item ${isDone ? 'done' : ''}">
                  <label class="checkbox-label" style="flex: 1;">
                    <input type="checkbox" ${isDone ? 'checked' : ''} onchange="window.app.toggleChecklistDoc('${key}', this.checked)">
                    <span>${doc}</span>
                  </label>
                  ${isDone ? '<span class="badge badge-success">Prêt</span>' : '<span class="tag">À fournir</span>'}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('')}
  `;
}

// 6. Budget Simulator Tab
function renderTabBudget(allProgramIds) {
  if (!allProgramIds.length) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted);">Ajoutez des formations à vos favoris ou candidatures pour comparer leurs budgets annuels réels.</p>
      </div>
    `;
  }

  const progs = allProgramIds.map(id => PROGRAMS.find(p => p.id === id)).filter(Boolean);
  const userProfile = Storage.get("profile", {}) || {};
  const currentCurrency = BudgetService.getCurrentCurrency();

  return `
    <div class="card">
      <div class="flex-between">
        <div>
          <h3>Comparatif des Coûts Annuels Estimés</h3>
          <p class="card-subtitle">Affichage synchronisé en Euros et Dinars Tunisiens (TND).</p>
        </div>
        <div class="currency-toggle">
          <button class="currency-btn ${currentCurrency === 'EUR' ? 'active' : ''}" onclick="window.app.toggleCurrency('EUR')">EUR (€)</button>
          <button class="currency-btn ${currentCurrency === 'TND' ? 'active' : ''}" onclick="window.app.toggleCurrency('TND')">TND (DT)</button>
        </div>
      </div>

      <div class="table-responsive" style="margin-top: 1.25rem;">
        <table>
          <thead>
            <tr>
              <th>Formation</th>
              <th>Frais de scolarité</th>
              <th>Logement annuel</th>
              <th>Vie quotidienne</th>
              <th>TOTAL ESTIMÉ</th>
              <th>Compatibilité Budget</th>
            </tr>
          </thead>
          <tbody>
            ${progs.map(p => {
              const b = BudgetService.calculateProgramBudget(p);
              const isUnderBudget = userProfile.budgetEur ? b.totalEur <= userProfile.budgetEur : true;

              return `
                <tr>
                  <td>
                    <b>${escapeHtml(p.name)}</b>
                    <div class="card-subtitle">${UNIVERSITIES.find(u => u.id === p.universityId)?.name}</div>
                  </td>
                  <td>${BudgetService.format(p.feePerYear, p.currency)}</td>
                  <td>${BudgetService.format(b.breakdown["Logement & Résidence (12 mois)"], b.currency)}</td>
                  <td>${BudgetService.format(b.breakdown["Alimentation & Vie quotidienne"], b.currency)}</td>
                  <td style="font-weight: 700; color: var(--color-primary);">
                    ${BudgetService.format(b.totalNative, b.currency)}
                    <div class="input-help">${BudgetService.format(b.totalNative, b.currency, 'TND')}</div>
                  </td>
                  <td>
                    ${userProfile.budgetEur ? `
                      <span class="badge ${isUnderBudget ? 'badge-success' : 'badge-warning'}">
                        ${isUnderBudget ? '✓ Dans votre budget' : '⚠️ Dépasse votre budget'}
                      </span>
                    ` : '<span class="tag">Budget non spécifié</span>'}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// 7. Notifications Tab
function renderTabNotifications(allProgramIds, applications) {
  const notifs = [];

  // Check deadlines
  allProgramIds.forEach(id => {
    const p = PROGRAMS.find(prog => prog.id === id);
    if (!p) return;
    const days = BudgetService.getDaysRemaining(p.deadline);
    if (days > 0 && days <= 60) {
      notifs.push({
        type: days <= 30 ? "danger" : "warning",
        icon: "⏰",
        title: `Échéance proche : ${p.name}`,
        desc: `Il ne reste que ${days} jour(s) pour déposer votre candidature avant la deadline du ${BudgetService.formatDate(p.deadline)}.`
      });
    }
  });

  // Check accepted applications
  applications.filter(a => a.status === "Acceptée (Offre reçue)").forEach(app => {
    const p = PROGRAMS.find(prog => prog.id === app.programId);
    if (p) {
      notifs.push({
        type: "success",
        icon: "🎉",
        title: `Félicitations pour votre acceptation : ${p.name} !`,
        desc: "Finalisez votre choix sur la plateforme officielle (Campus France / Universitaly / IRCC) et commencez immédiatement le dossier de visa consulaire."
      });
    }
  });

  if (!notifs.length) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <span style="font-size: 2.5rem;">✨</span>
        <h3>Aucune alerte urgente</h3>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">
          Vos démarches sont à jour. Les rappels automatiques apparaîtront ici à l'approche de vos deadlines.
        </p>
      </div>
    `;
  }

  return `
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${notifs.map(n => `
        <div class="alert alert-${n.type}">
          <span style="font-size: 1.5rem;">${n.icon}</span>
          <div>
            <b>${n.title}</b>
            <div style="margin-top: 0.25rem;">${n.desc}</div>
          </div>
        </div>
      `).join('')}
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
