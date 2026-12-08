/**
 * StudyWay Tunisia - Home View
 */

import { renderFlag } from "../config.js";
import { COUNTRIES } from "../data/countries.js";
import { UNIVERSITIES } from "../data/universities.js";
import { PROGRAMS } from "../data/programs.js";
import { ROADMAP } from "../data/guide-data.js";
import { BudgetService } from "../services/budget.js";

export function renderHome(state, router) {
  const currentCurrency = BudgetService.getCurrentCurrency();

  return `
    <!-- Hero Banner -->
    <section class="hero-banner">
      <div class="hero-content">
      <div class="hero-pill">
        ${renderFlag("TN", 18)} Plateforme d'accompagnement · Étudiants & Bacheliers Tunisiens
      </div>
      <h1 class="hero-title">
        Votre projet d'études à l'étranger, <span class="hero-highlight">en toute sérénité</span>.
      </h1>
      <p class="hero-lead">
        Explorez les formations universitaires, maîtrisez les procédures officielles (Campus France Tunisie, Uni-Assist, Universitaly, IRCC), estimez votre budget en Dinars Tunisiens et suivez vos candidatures étape par étape.
      </p>
      <div class="hero-actions">
        <button class="btn hero-btn-primary btn-lg" onclick="window.app.navigate('search')">
          🔍 Trouver une formation
        </button>
        <button class="btn hero-btn-secondary btn-lg" onclick="window.app.navigate('visa')">
          🛂 Guides Visas & Démarches
        </button>
        <button class="btn hero-btn-secondary btn-lg" style="border-color: var(--brand-gold-light);" onclick="window.app.openChatbot()">
          💬 Conseiller IA (Chatbot)
        </button>
        <a class="btn hero-btn-secondary btn-lg" href="studyway-story.html">
          🎬 Voir l'animation StudyWay
        </a>
      </div>
      </div>
    </section>

    <!-- Chatbot Assistant Banner -->
    <div class="card" style="margin-bottom: 2rem; background: linear-gradient(135deg, var(--bg-surface), var(--color-primary-light)); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <div style="font-size: 2.2rem; background: var(--bg-surface); padding: 0.4rem 0.6rem; border-radius: var(--radius-full); border: 1px solid var(--border-color); line-height: 1;">👨🏻‍🎓</div>
        <div>
          <h3 style="margin: 0; font-size: 1.1rem; color: var(--color-primary);">Une question sur vos démarches ou visas ?</h3>
          <p style="margin: 0.2rem 0 0; font-size: 0.88rem; color: var(--text-secondary);">
            Discutez en direct avec <b>Mohamed Salah</b>, votre conseiller virtuel spécialisé dans les procédures pour étudiants tunisiens (Campus France, compte bloqué, bourses, BCT).
          </p>
        </div>
      </div>
      <button class="btn btn-primary" onclick="window.app.openChatbot()">
        💬 Discuter avec Mohamed Salah
      </button>
    </div>

    <!-- Key Stats Strip -->
    <div class="grid grid-4" style="margin-bottom: 2.5rem;">
      <div class="stat-card">
        <div class="stat-value">${PROGRAMS.length}</div>
        <div class="stat-label">Formations répertoriées</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${UNIVERSITIES.length}</div>
        <div class="stat-label">Universités de premier plan</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${Object.keys(COUNTRIES).length}</div>
        <div class="stat-label">Destinations majeures</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">100%</div>
        <div class="stat-label">Sources officielles vérifiées</div>
      </div>
    </div>

    <!-- Destinations Section -->
    <div class="flex-between" style="margin-bottom: 1rem;">
      <h2>Destinations populaires</h2>
      <button class="btn btn-sm btn-outline" onclick="window.app.navigate('visa')">Voir tous les guides visas →</button>
    </div>
    <div class="grid" style="margin-bottom: 2.5rem;">
      ${Object.entries(COUNTRIES).map(([code, country]) => {
        const countryProgs = PROGRAMS.filter(p => {
          const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
          return u && u.country === code;
        });
        const countryUnis = UNIVERSITIES.filter(u => u.country === code);

        return `
          <div class="card card-hover">
            <div class="card-header">
              ${renderFlag(code, 38)}
              <span class="tag">${countryUnis.length} universités</span>
            </div>
            <div class="card-body">
              <h3 class="card-title">${country.name}</h3>
              <p class="card-subtitle" style="margin-bottom: 0.75rem;">${country.visaType.split('(')[0]}</p>
              <div class="program-meta-list">
                <div class="program-meta-item">
                  <span class="program-meta-icon">💰</span>
                  <span>Coût de vie : ≈ <b>${BudgetService.format(country.livingCostPerMonth, country.currency)}/mois</b></span>
                </div>
                <div class="program-meta-item">
                  <span class="program-meta-icon">🏢</span>
                  <span>Dépôt visa : ${country.appointmentCenter.split('(')[0]}</span>
                </div>
              </div>
            </div>
            <div class="card-footer">
              <button class="btn btn-sm btn-primary" onclick="window.app.setSearchFilter({country: '${code}'}); window.app.navigate('search')">
                ${countryProgs.length} Formations
              </button>
              <button class="btn btn-sm btn-outline" onclick="window.app.navigate('visa')">
                Procédure visa
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- 6-Step Roadmap Section -->
    <div class="flex-between">
      <h2>Votre parcours d'études en 6 étapes clés</h2>
      <button class="btn btn-sm btn-outline" onclick="window.app.navigate('guide')">Lire le guide complet →</button>
    </div>
    <p class="card-subtitle" style="margin-bottom: 1.25rem;">
      Un calendrier chronologique adapté aux spécificités des bacheliers et diplômés de l'enseignement supérieur tunisien.
    </p>
    <div class="grid grid-3" style="margin-bottom: 2.5rem;">
      ${ROADMAP.map((step) => `
        <div class="card step-card card-hover">
          <div class="step-number">ÉTAPE ${step.step} · ${step.timeframe}</div>
          <h3 class="card-title" style="font-size: 1.05rem;">${step.title}</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${step.description}</p>
          <div class="input-help" style="color: var(--color-gold); font-weight: 500;">
            💡 ${step.tips}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Value Propositions Strip -->
    <h2>Pourquoi utiliser StudyWay Tunisie ?</h2>
    <div class="grid grid-3" style="margin-bottom: 2.5rem;">
      <div class="card">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎯</div>
        <h3>Score de compatibilité intelligent</h3>
        <p>Évaluez vos chances d'admission en fonction de votre moyenne au Bac ou en Licence tunisienne, votre niveau de langue et votre budget familial.</p>
      </div>
      <div class="card">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">💵</div>
        <h3>Budget transparent en Dinars (TND)</h3>
        <p>Convertissez instantanément frais de scolarité, logement, caution de compte bloqué et billets d'avion en Dinars Tunisiens pour une visibilité totale.</p>
      </div>
      <div class="card">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🏛️</div>
        <h3>100% Conforme aux consulats</h3>
        <p>Des checklists précises : procédure Campus France Tunisie, équivalence CESS, attestation CIMEA, légalisation au Ministère des Affaires Étrangères.</p>
      </div>
    </div>
  `;
}
