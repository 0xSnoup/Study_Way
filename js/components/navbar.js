/**
 * StudyWay Tunisia - Header & Navigation Component
 */

import { CONFIG, renderFlag } from "../config.js";
import { Storage } from "../services/storage.js";
import { BudgetService } from "../services/budget.js";

export function renderNavbar(state) {
  const currentView = state.currentView || "home";
  const user = state.user;
  const comparedCount = (state.comparedIds || []).length;
  const currentCurrency = BudgetService.getCurrentCurrency();
  const theme = Storage.get("theme", "light");

  const navLinks = [
    { id: "home", label: "Accueil" },
    { id: "search", label: "Formations" },
    { id: "visa", label: "Visas" },
    { id: "tests", label: "Tests" },
    { id: "guide", label: "Guide & FAQ" },
    { id: "advisor", label: "Conseiller IA" },
    { id: "cmp", label: `Comparer ${comparedCount > 0 ? `(${comparedCount})` : ''}` },
    { id: "dash", label: "Mon espace" }
  ];

  if (user && user.role === "admin") {
    navLinks.push({ id: "admin", label: "Administration 🛡️" });
  }

  return `
    <div class="header-inner">
      <div class="logo" onclick="window.app.navigate('home')" role="link" aria-label="StudyWay Tunisie — Accueil">
        <img class="logo-img" src="assets/logo-icon.png" alt="" width="100" height="56">
        <span class="logo-word">Study<span>Way</span></span>
        <span class="logo-badge">Tunisie ${renderFlag("TN", 18)}</span>
      </div>

      <nav id="main-nav" class="${state.mobileMenuOpen ? 'open' : ''}">
        ${navLinks.map(link => `
          <button 
            class="nav-link ${currentView === link.id ? 'active' : ''}" 
            onclick="${link.id === 'chat' ? 'window.app.openChatbot()' : `window.app.navigate('${link.id}')`}; window.app.closeMobileMenu();"
          >
            ${link.label}
          </button>
        `).join('')}
      </nav>

      <div class="header-actions">
        <!-- Chatbot Header Button -->
        <button 
          class="btn btn-sm btn-outline header-chat-btn" 
          style="border-color: var(--color-primary); color: var(--color-primary); font-weight: 600;"
          onclick="window.app.openChatbot()"
          title="Discuter avec Mohamed Salah (Conseiller IA)"
        >
          💬 Chatbot
        </button>
        <!-- Currency Switcher -->
        <div class="currency-toggle" style="margin-right: 0.25rem;">
          <button 
            class="currency-btn ${currentCurrency === 'EUR' ? 'active' : ''}" 
            onclick="window.app.toggleCurrency('EUR')"
            title="Afficher en Euros (€)"
          >
            €
          </button>
          <button 
            class="currency-btn ${currentCurrency === 'TND' ? 'active' : ''}" 
            onclick="window.app.toggleCurrency('TND')"
            title="Afficher en Dinars Tunisiens (DT)"
          >
            DT
          </button>
        </div>

        <!-- Theme Toggle Button -->
        <button 
          class="btn btn-sm btn-outline btn-icon" 
          onclick="window.app.toggleTheme()" 
          title="Basculer le thème clair / sombre"
          aria-label="Basculer le thème"
        >
          ${theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <!-- User Authentication Status -->
        ${user ? `
          <div class="row" style="gap: 0.35rem;">
            <button class="btn btn-sm btn-primary" onclick="window.app.navigate('dash')">
              👤 ${escapeHtml(user.name.split(' ')[0])}
            </button>
          </div>
        ` : `
          <button class="btn btn-sm btn-outline header-login-btn" onclick="window.app.openAuth('login')">
            Connexion
          </button>
          <button class="btn btn-sm btn-gold" onclick="window.app.openAuth('register')">
            S'inscrire
          </button>
        `}

        <!-- Mobile Menu Toggle Button -->
        <button 
          class="mobile-nav-toggle" 
          onclick="window.app.toggleMobileMenu()" 
          aria-label="Menu"
        >
          ☰
        </button>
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
