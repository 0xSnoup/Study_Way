/**
 * StudyWay Tunisia - Authentication & Session Service
 */

import { Storage } from "./storage.js";

async function hashPassword(plainText) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plainText);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

const MIN_PASSWORD = 8;
// Per-user data that is stored in the database when the API is active
const SYNC_KEYS = ["profile", "apps", "favs", "cmp", "checked_docs", "preferred_currency"];

async function api(method, path, body) {
  const res = await fetch("/api" + path, {
    method,
    credentials: "same-origin",
    headers: body !== undefined ? { "Content-Type": "application/json" } : {},
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch (e) { /* empty body */ }
  return { ok: res.ok, status: res.status, data: data || {} };
}

export const Auth = {
  apiMode: false,      // true when the Node server + database are available
  demoEnabled: true,   // show the "demo accounts" shortcuts
  _user: null,

  // Detect the database API (falls back to browser-only mode when opened as a file or on static hosting)
  async init() {
    try {
      if (location.protocol.startsWith("http")) {
        const r = await fetch("/api/health", { cache: "no-store" });
        const j = r.ok ? await r.json() : null;
        this.apiMode = !!(j && j.db === true);
        if (this.apiMode) this.demoEnabled = !!j.demo;
      }
    } catch (e) { this.apiMode = false; }

    if (!this.apiMode) {
      await this.initDemoAccounts();
      return;
    }

    // Save changes of per-user data to the database
    Storage.onSet = (key, value) => {
      if (this._user && SYNC_KEYS.includes(key)) api("PUT", "/data/" + key, { value }).catch(() => {});
    };
    Storage.onRemove = (key) => {
      if (this._user && SYNC_KEYS.includes(key)) api("DELETE", "/data/" + key).catch(() => {});
    };

    const me = await api("GET", "/auth/me");
    this._user = me.data.user || null;
    if (this._user) await this._afterSignIn();
    else this._clearLocalUserData();
  },

  _clearLocalUserData() {
    SYNC_KEYS.forEach(k => Storage.removeSilent(k));
    Storage.removeSilent("api_users");
  },

  // Load this user's data from the database into the browser
  async _afterSignIn() {
    this._clearLocalUserData();
    const res = await api("GET", "/data");
    Object.entries(res.data.data || {}).forEach(([k, v]) => Storage.setSilent(k, v));
    if (this._user && this._user.role === "admin") await this.refreshAdminUsers();
  },

  async refreshAdminUsers() {
    if (!this.apiMode) return;
    const res = await api("GET", "/admin/users");
    if (res.ok) {
      const map = {};
      (res.data.users || []).forEach(u => { map[u.email] = u; });
      Storage.setSilent("api_users", map);
    }
  },

  // Initialize default demo accounts if not already seeded (browser-only mode)
  async initDemoAccounts() {
    let users = Storage.get("users", null);

    // Rename the demo student created by an earlier version
    if (users && users["etudiant@demo.tn"] && users["etudiant@demo.tn"].name === "Youssef Ben Salem") {
      users["etudiant@demo.tn"].name = "Mohamed Salah Boumaiza";
      Storage.set("users", users);
      const sess = Storage.get("session", null);
      if (sess && sess.email === "etudiant@demo.tn") Storage.set("session", { ...sess, name: "Mohamed Salah Boumaiza" });
    }

    if (!users) {
      users = {};
      const studentHash = await hashPassword("etudiant123");
      const adminHash = await hashPassword("admin123");

      users["etudiant@demo.tn"] = {
        name: "Mohamed Salah Boumaiza",
        email: "etudiant@demo.tn",
        hash: studentHash,
        role: "student",
        createdAt: new Date().toISOString()
      };

      users["admin@studyway.tn"] = {
        name: "Administrateur StudyWay",
        email: "admin@studyway.tn",
        hash: adminHash,
        role: "admin",
        createdAt: new Date().toISOString()
      };

      Storage.set("users", users);

      // Pre-seed an initial profile for demo student if empty
      const currentProfile = Storage.get("profile", null);
      if (!currentProfile) {
        Storage.set("profile", {
          diploma: "Licence en Sciences de l'Informatique (FST)",
          specialty: "Génie Logiciel",
          average: 14.2,
          level: "Master",
          field: "Informatique & IA",
          budgetEur: 14000,
          preferredCountries: ["FR", "DE", "CA"],
          languages: {
            fr: "C1",
            en: "B2",
            de: "B1",
            it: "A1"
          }
        });
      }
    }
  },

  getCurrentUser() {
    return this.apiMode ? this._user : Storage.get("session", null);
  },

  async login(email, password) {
    if (this.apiMode) {
      let res;
      try { res = await api("POST", "/auth/login", { email, password }); }
      catch (e) { return { success: false, error: "Serveur injoignable. Vérifiez votre connexion." }; }
      if (!res.ok) return { success: false, error: res.data.error || "Connexion impossible." };
      this._user = res.data.user;
      await this._afterSignIn();
      return { success: true, user: this._user };
    }

    await this.initDemoAccounts();
    const cleanEmail = email.trim().toLowerCase();
    const users = Storage.get("users", {});
    const user = users[cleanEmail];

    if (!user) {
      return { success: false, error: "Aucun compte trouvé avec cette adresse email." };
    }

    const hashedInput = await hashPassword(password);
    if (user.hash !== hashedInput) {
      return { success: false, error: "Mot de passe incorrect." };
    }

    const sessionData = {
      email: user.email,
      name: user.name,
      role: user.role
    };

    Storage.set("session", sessionData);
    return { success: true, user: sessionData };
  },

  async register(name, email, password, extra = {}) {
    if (this.apiMode) {
      let res;
      try { res = await api("POST", "/auth/register", { name, email, password, ...extra }); }
      catch (e) { return { success: false, error: "Serveur injoignable. Vérifiez votre connexion." }; }
      if (!res.ok) return { success: false, error: res.data.error || "Inscription impossible." };
      this._user = res.data.user;
      this._clearLocalUserData();
      return { success: true, user: this._user };
    }

    await this.initDemoAccounts();
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanName) {
      return { success: false, error: "Veuillez renseigner votre nom complet." };
    }

    if (!cleanEmail || !/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      return { success: false, error: "Veuillez renseigner une adresse email valide." };
    }

    if (!password || password.length < MIN_PASSWORD) {
      return { success: false, error: `Le mot de passe doit comporter au moins ${MIN_PASSWORD} caractères.` };
    }

    const users = Storage.get("users", {});
    if (users[cleanEmail]) {
      return { success: false, error: "Un compte existe déjà avec cette adresse email." };
    }

    const hashedPassword = await hashPassword(password);
    const role = "student"; // administrators are never created from the public sign-up form

    users[cleanEmail] = {
      name: cleanName,
      email: cleanEmail,
      hash: hashedPassword,
      role: role,
      phone: extra.phone || "",
      level: extra.level || "",
      country: extra.country || "",
      createdAt: new Date().toISOString()
    };

    Storage.set("users", users);

    const sessionData = {
      email: cleanEmail,
      name: cleanName,
      role: role
    };

    Storage.set("session", sessionData);
    return { success: true, user: sessionData };
  },

  logout() {
    if (this.apiMode) {
      api("POST", "/auth/logout").catch(() => {});
      this._user = null;
      this._clearLocalUserData();
      return;
    }
    Storage.remove("session");
  }
};
