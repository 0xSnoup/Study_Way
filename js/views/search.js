/**
 * StudyWay Tunisia - Program Search & Filter Catalog View
 */

import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { CONFIG, renderFlag } from "../config.js";
import { ScoringService } from "../services/scoring.js";
import { BudgetService } from "../services/budget.js";
import { Storage } from "../services/storage.js";

export function renderSearch(state) {
  const f = state.filters || {};
  const query = (f.q || "").toLowerCase().trim();
  const profile = Storage.get("profile", null);
  const currentCurrency = BudgetService.getCurrentCurrency();

  // Filter logic
  let filtered = PROGRAMS.filter(prog => {
    const uni = UNIVERSITIES.find(u => u.id === prog.universityId);
    if (!uni) return false;

    // Filter by country
    if (f.country && uni.country !== f.country) return false;

    // Filter by level
    if (f.level && prog.level !== f.level) return false;

    // Filter by field
    if (f.field && prog.field !== f.field) return false;

    // Filter by language
    if (f.lang && prog.language !== f.lang) return false;

    // Filter by max fee in EUR
    if (f.maxFee) {
      const feeInEur = BudgetService.convert(prog.feePerYear, prog.currency, "EUR");
      if (feeInEur > Number(f.maxFee)) return false;
    }

    // Text search in program name, university name, city, faculty
    if (query) {
      const matchName = prog.name.toLowerCase().includes(query);
      const matchUni = uni.name.toLowerCase().includes(query);
      const matchCity = uni.city.toLowerCase().includes(query);
      const matchFaculty = (prog.faculty || "").toLowerCase().includes(query);
      const matchField = (prog.field || "").toLowerCase().includes(query);
      if (!matchName && !matchUni && !matchCity && !matchFaculty && !matchField) return false;
    }

    return true;
  });

  // Calculate scores
  const scoredItems = filtered.map(prog => {
    const scoreResult = ScoringService.calculateScore(prog, profile);
    return {
      program: prog,
      scoreData: scoreResult
    };
  });

  // Sorting
  const sortBy = f.sortBy || "score";
  scoredItems.sort((a, b) => {
    if (sortBy === "score") {
      const scoreA = a.scoreData ? a.scoreData.score : -1;
      const scoreB = b.scoreData ? b.scoreData.score : -1;
      return scoreB - scoreA;
    } else if (sortBy === "deadline") {
      return a.program.deadline.localeCompare(b.program.deadline);
    } else if (sortBy === "fee_asc") {
      const feeA = BudgetService.convert(a.program.feePerYear, a.program.currency, "EUR");
      const feeB = BudgetService.convert(b.program.feePerYear, b.program.currency, "EUR");
      return feeA - feeB;
    } else if (sortBy === "fee_desc") {
      const feeA = BudgetService.convert(a.program.feePerYear, a.program.currency, "EUR");
      const feeB = BudgetService.convert(b.program.feePerYear, b.program.currency, "EUR");
      return feeB - feeA;
    }
    return 0;
  });

  const favorites = Storage.get("favs", []);
  const comparedIds = state.comparedIds || [];

  return `
    <div class="flex-between" style="margin-bottom: 1.25rem;">
      <div>
        <h1 style="margin-bottom: 0.25rem;">Catalogue des Formations</h1>
        <p class="card-subtitle">
          Trouvez la formation idéale adaptée à vos diplômes, votre niveau de langue et vos objectifs d'études.
        </p>
      </div>

      <!-- Currency Switcher -->
      <div class="currency-toggle" title="Changer l'affichage de la monnaie">
        <button class="currency-btn ${currentCurrency === 'EUR' ? 'active' : ''}" onclick="window.app.toggleCurrency('EUR')">
          EUR (€)
        </button>
        <button class="currency-btn ${currentCurrency === 'TND' ? 'active' : ''}" onclick="window.app.toggleCurrency('TND')">
          TND (DT)
        </button>
      </div>
    </div>

    <!-- Search Controls & Filter Bar -->
    <div class="search-controls">
      <div class="search-input-wrapper">
        <span class="search-input-icon">🔍</span>
        <input 
          type="text" 
          id="search-query-input"
          placeholder="Rechercher par formation, université, ville ou spécialité (ex: Sorbonne, IA, Milan, Master)..."
          value="${escapeHtml(f.q || '')}"
          oninput="window.app.handleSearchInput(this.value)"
        >
      </div>

      <div class="filter-grid">
        <!-- Destination Country -->
        <select onchange="window.app.setSearchFilter({ country: this.value })">
          <option value="">Tous les pays</option>
          ${Object.entries(COUNTRIES).map(([code, c]) => `
            <option value="${code}" ${f.country === code ? 'selected' : ''}>
              ${c.flag} ${c.name}
            </option>
          `).join('')}
        </select>

        <!-- Degree Level -->
        <select onchange="window.app.setSearchFilter({ level: this.value })">
          <option value="">Tous les niveaux</option>
          ${CONFIG.STUDY_LEVELS.map(lvl => `
            <option value="${lvl}" ${f.level === lvl ? 'selected' : ''}>${lvl}</option>
          `).join('')}
        </select>

        <!-- Field of Study -->
        <select onchange="window.app.setSearchFilter({ field: this.value })">
          <option value="">Tous les domaines</option>
          ${CONFIG.FIELDS_OF_STUDY.map(fld => `
            <option value="${fld}" ${f.field === fld ? 'selected' : ''}>${fld}</option>
          `).join('')}
        </select>

        <!-- Language of Instruction -->
        <select onchange="window.app.setSearchFilter({ lang: this.value })">
          <option value="">Toutes les langues</option>
          ${Object.entries(CONFIG.LANGUAGE_NAMES).map(([code, name]) => `
            <option value="${code}" ${f.lang === code ? 'selected' : ''}>${name}</option>
          `).join('')}
        </select>

        <!-- Max Tuition Fee -->
        <select onchange="window.app.setSearchFilter({ maxFee: this.value })">
          <option value="">Tous les frais</option>
          <option value="1000" ${f.maxFee === '1000' ? 'selected' : ''}>≤ 1 000 € / an</option>
          <option value="4000" ${f.maxFee === '4000' ? 'selected' : ''}>≤ 4 000 € / an</option>
          <option value="10000" ${f.maxFee === '1000' ? 'selected' : ''}>≤ 10 000 € / an</option>
          <option value="20000" ${f.maxFee === '20000' ? 'selected' : ''}>≤ 20 000 € / an</option>
        </select>

        <!-- Sort by -->
        <select onchange="window.app.setSearchFilter({ sortBy: this.value })">
          <option value="score" ${sortBy === 'score' ? 'selected' : ''}>Trier par : Compatibilité 🎯</option>
          <option value="deadline" ${sortBy === 'deadline' ? 'selected' : ''}>Trier par : Prochaine deadline ⏰</option>
          <option value="fee_asc" ${sortBy === 'fee_asc' ? 'selected' : ''}>Trier par : Frais croissants</option>
          <option value="fee_desc" ${sortBy === 'fee_desc' ? 'selected' : ''}>Trier par : Frais décroissants</option>
        </select>
      </div>

      <div class="filter-active-bar">
        <span><b>${scoredItems.length}</b> formation(s) trouvée(s)</span>
        <button class="btn btn-sm btn-outline" onclick="window.app.resetSearchFilters()">
          Réinitialiser tous les filtres
        </button>
      </div>
    </div>

    ${!profile ? `
      <div class="alert alert-info">
        <span>💡</span>
        <div>
          <b>Complétez votre profil académique</b> dans « Mon espace » (moyenne au Bac ou en Licence tunisienne, certifications de langues, budget) pour activer le calcul automatique de votre score de compatibilité !
          <a href="#" onclick="window.app.navigate('dashboard', 'profil'); return false;" style="font-weight: 600; margin-left: 0.5rem;">Remplir mon profil →</a>
        </div>
      </div>
    ` : ''}

    <!-- Program Cards Grid -->
    <div class="grid">
      ${scoredItems.map(({ program: p, scoreData }) => {
        const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
        const c = COUNTRIES[u.country];
        const daysLeft = BudgetService.getDaysRemaining(p.deadline);
        const isFav = favorites.includes(p.id);
        const isCompared = comparedIds.includes(p.id);

        let deadlineBadge = '';
        if (daysLeft < 0) {
          deadlineBadge = `<span class="tag" style="color: var(--color-danger); border-color: var(--color-danger-border);">Session clôturée</span>`;
        } else if (daysLeft <= 30) {
          deadlineBadge = `<span class="deadline-pill deadline-urgent">⏰ J-${daysLeft}</span>`;
        } else {
          deadlineBadge = `<span class="deadline-pill deadline-normal">J-${daysLeft}</span>`;
        }

        let scoreBadge = '';
        if (scoreData) {
          const scoreClass = scoreData.isHigh ? 'high' : (scoreData.isMedium ? 'medium' : 'low');
          scoreBadge = `<span class="score-badge ${scoreClass}" title="Compatibilité avec votre profil : ${scoreData.score}%">🎯 ${scoreData.score}%</span>`;
        }

        return `
          <div class="card program-card">
            <div class="card-header">
              <div>
                <span class="flag-pill">${renderFlag(c.code, 18)} ${c.name}</span>
                <span class="card-subtitle" style="margin-left: 0.4rem;">${u.city}</span>
              </div>
              <div style="display: flex; gap: 0.35rem; align-items: center;">
                ${scoreBadge}
              </div>
            </div>

            <div class="card-body">
              <h3 class="card-title" style="font-size: 1.15rem; cursor: pointer;" onclick="window.app.showProgramDetail(${p.id})">
                ${escapeHtml(p.name)}
              </h3>
              <p class="card-subtitle" style="font-weight: 500;">
                ${escapeHtml(u.name)} · <span class="input-help" style="margin: 0;">${escapeHtml(p.faculty)}</span>
              </p>

              <div class="program-card-badges">
                <span class="tag">${p.level}</span>
                <span class="tag">${CONFIG.LANGUAGE_NAMES[p.language]} (${p.languageReq})</span>
                <span class="tag">${p.durationYears} an(s)</span>
                <span class="tag" style="font-weight: 600; color: var(--color-primary);">
                  ${BudgetService.format(p.feePerYear, p.currency)} / an
                </span>
              </div>

              <div class="program-meta-list">
                <div class="program-meta-item">
                  <span class="program-meta-icon">📅</span>
                  <span>Deadline : <b>${BudgetService.formatDate(p.deadline)}</b> (${deadlineBadge})</span>
                </div>
                <div class="program-meta-item">
                  <span class="program-meta-icon">🎓</span>
                  <span>Moyenne tunisienne indicative : <b>${p.minAverage}/20</b></span>
                </div>
              </div>
            </div>

            <div class="card-footer">
              <button class="btn btn-sm btn-primary" onclick="window.app.showProgramDetail(${p.id})">
                Fiche complète
              </button>
              <div class="row">
                <button 
                  class="btn btn-sm btn-outline ${isCompared ? 'btn-primary' : ''}" 
                  onclick="window.app.toggleCompare(${p.id})"
                  title="${isCompared ? 'Retirer du comparateur' : 'Ajouter au comparateur (max 3)'}"
                >
                  ${isCompared ? '✓ Comparé' : '⚖️ Comparer'}
                </button>
                <button 
                  class="btn btn-sm btn-outline btn-favorite ${isFav ? 'active' : ''}" 
                  onclick="window.app.toggleFavorite(${p.id})"
                  title="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
                >
                  ${isFav ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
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
