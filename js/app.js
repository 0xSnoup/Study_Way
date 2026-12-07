/**
 * StudyWay Tunisia - Main Application Controller & Router
 */

import { Storage } from "./services/storage.js";
import { Auth } from "./services/auth.js";
import { BudgetService } from "./services/budget.js";
import { Toast } from "./components/toast.js";
import { Modal } from "./components/modal.js";
import { renderNavbar } from "./components/navbar.js";
import { Chatbot } from "./components/chatbot.js";

// Views
import { renderHome } from "./views/home.js";
import { renderSearch } from "./views/search.js";
import { renderProgramDetail } from "./views/program-detail.js";
import { renderComparison } from "./views/comparison.js";
import { renderVisa } from "./views/visa.js";
import { renderTests } from "./views/tests.js";
import { renderGuide } from "./views/guide.js";
import { renderAdvisor } from "./views/advisor.js";
import { renderDashboard } from "./views/dashboard.js";
import { renderAdmin } from "./views/admin.js";
import { renderAuth } from "./views/auth.js";

class App {
  constructor() {
    this.state = {
      currentView: "home",
      activeProgramId: null,
      filters: {
        q: "",
        country: "",
        level: "",
        field: "",
        lang: "",
        maxFee: "",
        sortBy: "score"
      },
      activeVisaCountry: "FR",
      activeDashTab: "profil",
      authMode: "login",
      comparedIds: Storage.get("cmp", []),
      user: Auth.getCurrentUser(),
      mobileMenuOpen: false
    };

    this.chatbot = Chatbot;
    this.debounceTimer = null;
  }

  async init() {
    // Initialize demo accounts and profile if first run
    await Auth.init(); // detects the database API, falls back to browser-only mode
    this.state.user = Auth.getCurrentUser();
    this.state.comparedIds = Storage.get("cmp", []);

    // Apply saved theme
    const savedTheme = Storage.get("theme", "light");
    document.documentElement.setAttribute("data-theme", savedTheme);

    // Open the login / sign-up page when the URL hash asks for it (#register / #auth)
    const hashView = window.location.hash.replace("#", "").split("/")[0];
    if ((hashView === "register" || hashView === "auth") && !this.state.user) {
      this.state.authMode = hashView === "register" ? "register" : "login";
      this.state.currentView = "auth";
    }

    // Initial render
    this.render();

    // Initialize intelligent Chatbot
    this.chatbot.init();

    // Browser back/forward history handling
    window.addEventListener("popstate", (e) => {
      if (e.state && e.state.view) {
        this.state.currentView = e.state.view;
        this.state.activeProgramId = e.state.param || null;
        this.render();
      }
    });

    console.log("StudyWay Tunisie v2.0 démarré avec succès.");
  }

  navigate(view, param = null) {
    if (view === "dash" && !this.state.user) {
      Toast.info("Veuillez vous connecter pour accéder à votre espace étudiant.");
      view = "auth";
    }

    if (view === "admin" && (!this.state.user || this.state.user.role !== "admin")) {
      Toast.warning("Accès réservé aux administrateurs de la plateforme.");
      view = "auth";
    }

    // Login and sign-up share one page ("register" is just the other side of the card)
    if (view === "register") {
      this.state.authMode = "register";
      view = "auth";
    }
    if (view === "auth" && this.state.user) {
      Toast.info("Vous êtes déjà connecté.");
      view = this.state.user.role === "admin" ? "admin" : "dash";
    }

    this.state.currentView = view;
    this.state.activeProgramId = param;
    if (param && view === "dash") {
      this.state.activeDashTab = param;
    }

    window.history.pushState({ view, param }, "", `#${view}${param ? `/${param}` : ''}`);
    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Search filtering
  setSearchFilter(patch) {
    this.state.filters = { ...this.state.filters, ...patch };
    this.render();
  }

  handleSearchInput(value) {
    clearTimeout(this.debounceTimer);
    this.state.filters.q = value;
    this.debounceTimer = setTimeout(() => {
      this.render();
      // Keep focus on input
      const input = document.getElementById("search-query-input");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }, 280);
  }

  resetSearchFilters() {
    this.state.filters = {
      q: "",
      country: "",
      level: "",
      field: "",
      lang: "",
      maxFee: "",
      sortBy: "score"
    };
    this.render();
    Toast.info("Filtres réinitialisés.");
  }

  showProgramDetail(id) {
    this.navigate("prog", id);
  }

  // Favorites
  toggleFavorite(id) {
    let favs = Storage.get("favs", []);
    if (favs.includes(id)) {
      favs = favs.filter(x => x !== id);
      Toast.info("Formation retirée des favoris.");
    } else {
      favs.push(id);
      Toast.success("Formation ajoutée à vos favoris ❤️");
    }
    Storage.set("favs", favs);
    this.render();
  }

  // Comparisons
  toggleCompare(id) {
    let cmp = [...this.state.comparedIds];
    if (cmp.includes(id)) {
      cmp = cmp.filter(x => x !== id);
      Toast.info("Formation retirée du comparateur.");
    } else {
      if (cmp.length >= 4) {
        Toast.warning("Vous pouvez comparer au maximum 4 formations simultanément.");
        return;
      }
      cmp.push(id);
      Toast.success("Formation ajoutée au comparateur ⚖️");
    }
    this.state.comparedIds = cmp;
    Storage.set("cmp", cmp);
    this.render();
  }

  clearComparison() {
    this.state.comparedIds = [];
    Storage.set("cmp", []);
    this.render();
    Toast.info("Comparateur réinitialisé.");
  }

  // Applications
  applyToProgram(id) {
    if (!this.state.user) {
      Toast.info("Connectez-vous pour enregistrer votre candidature.");
      this.navigate("auth");
      return;
    }

    let apps = Storage.get("apps", []);
    const existing = apps.find(a => a.programId === id);
    if (!existing) {
      apps.push({
        programId: id,
        status: "Brouillon",
        createdAt: new Date().toISOString(),
        notes: ""
      });
      Storage.set("apps", apps);
      Toast.success("Candidature ajoutée à votre tableau de bord 📁");
    } else {
      Toast.info("Cette candidature existe déjà dans votre tableau de bord.");
    }

    this.state.activeDashTab = "apps";
    this.navigate("dash");
  }

  updateAppStatus(index, newStatus) {
    const apps = Storage.get("apps", []);
    if (apps[index]) {
      apps[index].status = newStatus;
      Storage.set("apps", apps);
      Toast.success(`Statut mis à jour : « ${newStatus} »`);
      this.render();
    }
  }

  updateAppNotes(index, notes) {
    const apps = Storage.get("apps", []);
    if (apps[index]) {
      apps[index].notes = notes;
      Storage.set("apps", apps);
      Toast.info("Notes enregistrées.");
    }
  }

  deleteApp(index) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette candidature de votre suivi ?")) {
      const apps = Storage.get("apps", []);
      apps.splice(index, 1);
      Storage.set("apps", apps);
      Toast.info("Candidature retirée.");
      this.render();
    }
  }

  // Profile
  saveProfile(e) {
    e.preventDefault();
    const checkedCountries = Array.from(document.querySelectorAll("input[name='pref_countries']:checked")).map(el => el.value);

    const profileData = {
      diploma: document.getElementById("p-dip")?.value || "",
      specialty: document.getElementById("p-spe")?.value || "",
      average: parseFloat(document.getElementById("p-avg")?.value) || 0,
      level: document.getElementById("p-lvl")?.value || "",
      field: document.getElementById("p-fld")?.value || "",
      budgetEur: parseFloat(document.getElementById("p-bud")?.value) || 0,
      preferredCountries: checkedCountries,
      languages: {
        fr: document.getElementById("p-lang-fr")?.value || "",
        en: document.getElementById("p-lang-en")?.value || "",
        de: document.getElementById("p-lang-de")?.value || "",
        it: document.getElementById("p-lang-it")?.value || ""
      }
    };

    Storage.set("profile", profileData);
    Toast.success("Profil enregistré ! Scores de compatibilité mis à jour.");
    this.render();
  }

  // Checklist
  toggleChecklistDoc(key, checked) {
    const checkedDocs = Storage.get("checked_docs", {}) || {};
    checkedDocs[key] = checked;
    Storage.set("checked_docs", checkedDocs);
    this.render();
  }

  // Admin source verification
  verifySource(sourceId) {
    const verifiedMap = Storage.get("verified_sources", {}) || {};
    verifiedMap[sourceId] = new Date().toISOString();
    Storage.set("verified_sources", verifiedMap);
    Toast.success("Source validée avec la date d'aujourd'hui ✅");
    this.render();
  }

  // Theme & Currency Toggles
  toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    Storage.set("theme", next);
    this.render();
  }

  toggleCurrency(curr) {
    BudgetService.setCurrency(curr);
    this.render();
    Toast.info(`Affichage des montants convertis en ${curr === 'TND' ? 'Dinars Tunisiens (DT)' : 'Euros (€)'}`);
  }

  toggleMobileMenu() {
    this.state.mobileMenuOpen = !this.state.mobileMenuOpen;
    this.render();
  }

  closeMobileMenu() {
    this.state.mobileMenuOpen = false;
    this.render();
  }

  setActiveVisaCountry(code) {
    this.state.activeVisaCountry = code;
    this.render();
  }

  setDashTab(tab) {
    this.state.activeDashTab = tab;
    this.render();
  }

  // ---- Login / sign-up page (sliding panel) ----
  openAuth(mode = "login") {
    this.state.mobileMenuOpen = false;
    this.state.authMode = mode === "register" ? "register" : "login";
    this.navigate("auth");
  }

  saMode(mode) {
    this.state.authMode = mode;
    const card = document.getElementById("sa-card");
    if (!card) return;
    card.classList.toggle("register", mode === "register");
    document.querySelectorAll(".sa-mtab").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    document.querySelectorAll(".sa-error").forEach(e => { e.textContent = ""; e.style.display = "none"; });
    setTimeout(() => {
      const first = document.querySelector(mode === "register" ? "#sa-r-name" : "#sa-l-email");
      if (first) first.focus({ preventScroll: true });
    }, 450);
  }

  saTogglePw(id, btn) {
    const input = document.getElementById(id);
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.textContent = show ? "🙈" : "👁";
  }

  saStrength(value) {
    const bar = document.getElementById("sa-meter-bar");
    const label = document.getElementById("sa-meter-label");
    if (!bar || !label) return;
    let score = 0;
    if (value.length >= 8) score++;
    if (value.length >= 12) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score++;
    if (!value) score = 0;
    const levels = [
      { w: 0, c: "transparent", t: "Majuscules, chiffres et symboles renforcent votre mot de passe." },
      { w: 25, c: "#dc2626", t: "Mot de passe faible" },
      { w: 50, c: "#ea580c", t: "Mot de passe moyen" },
      { w: 75, c: "#d89933", t: "Bon mot de passe" },
      { w: 100, c: "#16a34a", t: "Mot de passe très solide" }
    ];
    const l = levels[score];
    bar.style.width = l.w + "%";
    bar.style.background = l.c;
    label.textContent = l.t;
  }

  saError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.style.display = msg ? "block" : "none";
  }

  async saLogin(e) {
    e.preventDefault();
    const email = document.getElementById("sa-l-email").value.trim();
    const password = document.getElementById("sa-l-password").value;
    if (!email || !password) return this.saError("sa-login-error", "Veuillez saisir votre email et votre mot de passe.");

    const btn = document.getElementById("sa-login-btn");
    btn.disabled = true;
    const res = await Auth.login(email, password);
    btn.disabled = false;
    if (!res.success) return this.saError("sa-login-error", res.error);

    this.state.user = res.user;
    this.state.comparedIds = Storage.get("cmp", []);
    Toast.success(`Ravi de vous revoir, ${res.user.name} !`);
    this.navigate(res.user.role === "admin" ? "admin" : "dash");
  }

  async saRegister(e) {
    e.preventDefault();
    const v = (id) => (document.getElementById(id) || {}).value || "";
    const name = v("sa-r-name").trim();
    const email = v("sa-r-email").trim();
    const password = v("sa-r-password");
    const level = v("sa-r-level");
    const country = v("sa-r-country");
    const err = (m) => this.saError("sa-register-error", m);

    if (!name) return err("Veuillez renseigner votre nom et prénom.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return err("Veuillez renseigner une adresse email valide.");
    if (password.length < 8) return err("Le mot de passe doit comporter au moins 8 caractères.");
    if (!document.getElementById("sa-r-terms").checked) return err("Veuillez accepter les conditions d'utilisation pour continuer.");

    const btn = document.getElementById("sa-register-btn");
    btn.disabled = true;
    const res = await Auth.register(name, email, password, { level, country });
    btn.disabled = false;
    if (!res.success) return err(res.error);

    // Start the student profile with what was chosen on the sign-up form
    if (level || country) {
      Storage.set("profile", {
        diploma: "", specialty: "", average: 0, level, field: "", budgetEur: 0,
        preferredCountries: country ? [country] : [],
        languages: { fr: "", en: "", de: "", it: "" }
      });
    }

    this.state.user = res.user;
    this.state.comparedIds = Storage.get("cmp", []);
    Toast.success(`Compte créé avec succès ! Bienvenue, ${res.user.name}.`);
    this.navigate("dash");
  }

  async demoLogin(role) {
    const email = role === "admin" ? "admin@studyway.tn" : "etudiant@demo.tn";
    const password = role === "admin" ? "admin123" : "etudiant123";
    const res = await Auth.login(email, password);
    if (res.success) {
      this.state.user = res.user;
    this.state.comparedIds = Storage.get("cmp", []);
      Toast.success(`Connecté en tant que : ${res.user.name} (${res.user.role})`);
      this.navigate(res.user.role === "admin" ? "admin" : "dash");
    }
  }

  logout() {
    Auth.logout();
    this.state.user = null;
    this.state.comparedIds = Storage.get("cmp", []);
    Toast.info("Vous avez été déconnecté.");
    this.navigate("home");
  }

  // Backup Export/Import
  exportBackup() {
    Storage.exportBackup();
    Toast.success("Fichier de sauvegarde téléchargé !");
  }

  // Main Render function
  render() {
    const navContainer = document.getElementById("app-header");
    const mainContainer = document.getElementById("app-main");

    if (navContainer) {
      navContainer.innerHTML = renderNavbar(this.state);
    }

    document.body.classList.toggle("page-auth", this.state.currentView === "auth");

    if (mainContainer) {
      let content = "";
      switch (this.state.currentView) {
        case "home":
          content = renderHome(this.state, this);
          break;
        case "search":
          content = renderSearch(this.state);
          break;
        case "prog":
          content = renderProgramDetail(this.state.activeProgramId);
          break;
        case "cmp":
          content = renderComparison(this.state);
          break;
        case "visa":
          content = renderVisa(this.state);
          break;
        case "tests":
          content = renderTests();
          break;
        case "guide":
          content = renderGuide();
          break;
        case "advisor":
          content = renderAdvisor();
          break;
        case "dash":
          content = renderDashboard(this.state);
          break;
        case "admin":
          content = renderAdmin(this.state);
          break;
        case "auth":
          content = renderAuth(this.state);
          break;
        default:
          content = renderHome(this.state, this);
      }
      mainContainer.innerHTML = content;
    }
  }

  openChatbot() {
    if (this.chatbot && !this.chatbot.isOpen) {
      this.chatbot.toggle();
    }
  }
}

// Instantiate and expose globally
window.app = new App();
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    window.app.init();
  });
} else {
  window.app.init();
}
