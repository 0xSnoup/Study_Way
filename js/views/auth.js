/**
 * StudyWay Tunisia - Login / Sign-up page (sliding panel interface)
 */

import { CONFIG, renderFlag } from "../config.js";
import { COUNTRIES } from "../data/countries.js";
import { Auth } from "../services/auth.js";

export function renderAuth(state) {
  const isReg = state.authMode === "register";

  const countryOptions = Object.values(COUNTRIES)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"))
    .map(c => `<option value="${c.code}">${c.flag} ${c.name}</option>`)
    .join("");

  const dbNote = Auth.apiMode
    ? `<span class="sa-note-dot on"></span> Connexion sécurisée · données enregistrées dans la base de données`
    : `<span class="sa-note-dot"></span> Mode local · données enregistrées dans ce navigateur uniquement`;

  return `
    <div class="sa-stage">
      <div class="sa-bg" aria-hidden="true">
        <span class="sa-orb sa-orb-1"></span>
        <span class="sa-orb sa-orb-2"></span>
        <span class="sa-orb sa-orb-3"></span>
        <span class="sa-fl sa-fl-1">${renderFlag("FR", 34)}</span><span class="sa-fl sa-fl-2">${renderFlag("DE", 34)}</span>
        <span class="sa-fl sa-fl-3">${renderFlag("CA", 34)}</span><span class="sa-fl sa-fl-4">${renderFlag("IT", 34)}</span>
        <span class="sa-fl sa-fl-5">${renderFlag("BE", 34)}</span><span class="sa-fl sa-fl-6">🎓</span>
      </div>

      <div class="sa-wrap">
        <div class="sa-card ${isReg ? "register" : ""}" id="sa-card">

          <div class="sa-mtabs" role="tablist">
            <button type="button" class="sa-mtab ${!isReg ? "active" : ""}" data-mode="login" onclick="window.app.saMode('login')">Connexion</button>
            <button type="button" class="sa-mtab ${isReg ? "active" : ""}" data-mode="register" onclick="window.app.saMode('register')">Inscription</button>
          </div>

          <!-- ============ LOGIN ============ -->
          <div class="sa-form sa-login">
            <form id="sa-login-form" onsubmit="window.app.saLogin(event)" novalidate>
              <img class="sa-form-logo" src="assets/logo-icon.png" alt="">
              <h2 class="sa-title">Bon retour !</h2>
              <p class="sa-sub">Connectez-vous pour retrouver vos candidatures et vos favoris.</p>

              <div class="sa-field">
                <span class="sa-ico">✉️</span>
                <input type="email" id="sa-l-email" placeholder="Adresse email" autocomplete="email" aria-label="Adresse email">
              </div>
              <div class="sa-field">
                <span class="sa-ico">🔒</span>
                <input type="password" id="sa-l-password" placeholder="Mot de passe" autocomplete="current-password" aria-label="Mot de passe">
                <button type="button" class="sa-eye" aria-label="Afficher le mot de passe" onclick="window.app.saTogglePw('sa-l-password', this)">👁</button>
              </div>

              <div class="sa-error" id="sa-login-error" role="alert"></div>
              <button type="submit" class="btn btn-gold btn-lg sa-submit" id="sa-login-btn">Se connecter</button>

              ${Auth.demoEnabled ? `
                <div class="sa-demo">
                  <span>Essayer sans compte</span>
                  <button type="button" onclick="window.app.demoLogin('student')">🎓 Étudiant</button>
                  <button type="button" onclick="window.app.demoLogin('admin')">🛡️ Admin</button>
                </div>` : ""}
            </form>
          </div>

          <!-- ============ REGISTER ============ -->
          <div class="sa-form sa-register">
            <form id="sa-register-form" onsubmit="window.app.saRegister(event)" novalidate>
              <img class="sa-form-logo" src="assets/logo-icon.png" alt="">
              <h2 class="sa-title">Créer un compte</h2>
              <p class="sa-sub">Gratuit, en moins d'une minute.</p>

              <div class="sa-field">
                <span class="sa-ico">👤</span>
                <input type="text" id="sa-r-name" placeholder="Nom et prénom" autocomplete="name" aria-label="Nom et prénom">
              </div>
              <div class="sa-field">
                <span class="sa-ico">✉️</span>
                <input type="email" id="sa-r-email" placeholder="Adresse email" autocomplete="email" aria-label="Adresse email">
              </div>
              <div class="sa-row">
                <div class="sa-field">
                  <span class="sa-ico">🎓</span>
                  <select id="sa-r-level" aria-label="Niveau d'études visé">
                    <option value="">Niveau visé</option>
                    ${CONFIG.STUDY_LEVELS.map(l => `<option value="${l}">${l}</option>`).join("")}
                  </select>
                </div>
                <div class="sa-field">
                  <span class="sa-ico">🌍</span>
                  <select id="sa-r-country" aria-label="Pays visé">
                    <option value="">Pays visé</option>
                    ${countryOptions}
                  </select>
                </div>
              </div>
              <div class="sa-field">
                <span class="sa-ico">🔒</span>
                <input type="password" id="sa-r-password" placeholder="Mot de passe (8 caractères min.)" autocomplete="new-password" aria-label="Mot de passe" oninput="window.app.saStrength(this.value)">
                <button type="button" class="sa-eye" aria-label="Afficher le mot de passe" onclick="window.app.saTogglePw('sa-r-password', this)">👁</button>
              </div>
              <div class="sa-meter"><div class="sa-meter-bar" id="sa-meter-bar"></div></div>
              <div class="sa-meter-label" id="sa-meter-label">Majuscules, chiffres et symboles renforcent votre mot de passe.</div>

              <label class="sa-terms">
                <input type="checkbox" id="sa-r-terms">
                <span>J'accepte les conditions d'utilisation et la politique de confidentialité.</span>
              </label>

              <div class="sa-error" id="sa-register-error" role="alert"></div>
              <button type="submit" class="btn btn-gold btn-lg sa-submit" id="sa-register-btn">Créer mon compte</button>
            </form>
          </div>

          <!-- ============ SLIDING OVERLAY ============ -->
          <div class="sa-overlay-wrap">
            <div class="sa-overlay">
              <div class="sa-ov sa-ov-left">
                <div class="sa-ov-logo"><img src="assets/logo-full.png" alt="StudyWay"></div>
                <h3>Déjà membre ?</h3>
                <p>Retrouvez votre espace étudiant, vos scores de compatibilité et le suivi de vos candidatures.</p>
                <button type="button" class="sa-ghost" onclick="window.app.saMode('login')">Se connecter</button>
              </div>
              <div class="sa-ov sa-ov-right">
                <div class="sa-ov-logo"><img src="assets/logo-full.png" alt="StudyWay"></div>
                <h3>Nouveau sur StudyWay ?</h3>
                <p>Créez votre compte gratuit et préparez vos études en France, Allemagne, Italie, Canada et Belgique.</p>
                <ul class="sa-ov-list">
                  <li>✓ Score de compatibilité par formation</li>
                  <li>✓ Budget détaillé en dinars</li>
                  <li>✓ Suivi de vos candidatures</li>
                </ul>
                <button type="button" class="sa-ghost" onclick="window.app.saMode('register')">Créer un compte</button>
              </div>
            </div>
          </div>
        </div>

        <p class="sa-note">${dbNote}</p>
      </div>
    </div>
  `;
}
