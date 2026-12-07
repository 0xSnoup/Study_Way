/**
 * StudyWay Tunisia - Intelligent Chatbot Counselor ("Mohamed Salah")
 */

import { replaceFlagsInHtml } from "../config.js";
import { Storage } from "../services/storage.js";
import { PROGRAMS } from "../data/programs.js";
import { UNIVERSITIES } from "../data/universities.js";
import { COUNTRIES } from "../data/countries.js";
import { BudgetService } from "../services/budget.js";

export const Chatbot = {
  isOpen: false,
  isTyping: false,
  messages: [],

  init() {
    this.messages = Storage.get("chat_history", null);
    // Drop a conversation saved with the previous advisor name
    if (Array.isArray(this.messages) && this.messages.some(m => m && typeof m.text === "string" && m.text.includes("Amira"))) {
      this.messages = null;
      Storage.remove("chat_history");
    }
    if (!this.messages || !this.messages.length) {
      this.messages = [
        {
          sender: "bot",
          time: this.getCurrentTime(),
          text: `Bonjour ! 👋 Je suis <b>Mohamed Salah</b>, votre conseiller d'orientation StudyWay.<br><br>Je réponds à toutes vos questions sur les démarches officielles (<b>Campus France Tunisie</b>, <b>Uni-Assist</b>, <b>Universitaly</b>, <b>IRCC Canada</b>), les bourses, le compte bloqué, les tests à l'<b>IFT</b> ou au <b>British Council</b> et la légalisation de vos diplômes tunisiens.<br><br>Comment puis-je vous aider aujourd'hui ?`,
          actions: [
            { label: "🇫🇷 Campus France Tunisie", query: "Comment fonctionne Campus France Tunisie ?" },
            { label: "🇩🇪 Compte bloqué Allemagne", query: "Quel est le montant du compte bloqué en Allemagne ?" },
            { label: "🇨🇦 Étudier au Canada & CAQ", query: "Comment obtenir le permis d'études pour le Canada ?" },
            { label: "🇮🇹 Bourses DSU en Italie", query: "Comment fonctionnent les bourses DSU en Italie ?" },
            { label: "💻 Formations Informatique & IA", query: "Quelles sont les meilleures formations en informatique ?" },
            { label: "🏦 Réglementation BCT", query: "Comment transférer l'allocation pour études avec la BCT ?" },
            { label: "📜 Légalisation des diplômes", query: "Comment faire légaliser mes diplômes en Tunisie ?" }
          ]
        }
      ];
      this.saveHistory();
    }

    this.renderWidget();
  },

  getCurrentTime() {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  },

  saveHistory() {
    Storage.set("chat_history", this.messages);
  },

  toggle() {
    this.isOpen = !this.isOpen;
    const win = document.getElementById("chatbot-window");
    const launcher = document.getElementById("chatbot-launcher");
    if (win) {
      if (this.isOpen) {
        win.classList.remove("hidden");
        this.scrollToBottom();
        const input = document.getElementById("chatbot-input");
        if (input) input.focus();
      } else {
        win.classList.add("hidden");
      }
    }
  },

  close() {
    this.isOpen = false;
    const win = document.getElementById("chatbot-window");
    if (win) win.classList.add("hidden");
  },

  clearHistory() {
    this.messages = [];
    Storage.remove("chat_history");
    this.init();
    this.renderMessages();
  },

  scrollToBottom() {
    setTimeout(() => {
      const container = document.getElementById("chatbot-messages");
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 50);
  },

  sendMessage(userText) {
    const text = (userText || "").trim();
    if (!text) return;

    // Add user message
    this.messages.push({
      sender: "user",
      time: this.getCurrentTime(),
      text: escapeHtml(text)
    });
    this.saveHistory();
    this.renderMessages();
    this.scrollToBottom();

    // Show typing indicator
    this.isTyping = true;
    this.renderTypingIndicator();

    // Réponse IA (Grok via /api/chat), repli sur les règles locales
    this.askAI().then(ai => {
      this.isTyping = false;
      const botResponse = ai ? { text: ai, actions: [] } : this.generateResponse(text);
      this.messages.push({
        sender: "bot",
        time: this.getCurrentTime(),
        text: botResponse.text,
        actions: botResponse.actions || []
      });
      this.saveHistory();
      this.renderMessages();
      this.scrollToBottom();
    });
  },

  buildContext() {
    return Object.values(COUNTRIES).map(c =>
      `${c.name} (${c.code})${c.needsVerification ? " [NON CONFIRMÉ]" : ""} | visa: ${c.visaType} | frais visa: ${c.visaFee} ${c.currency} | ressources: ${c.financialProof} | travail: ${c.workRights} | bourses: ${c.scholarships} | langues: ${c.teachingLanguage} | étapes: ${(c.steps || []).join(" > ")}`
    ).join("\n");
  },

  async askAI() {
    try {
      const history = this.messages.slice(-10).map(m => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: String(m.text).replace(/<[^>]+>/g, " ")
      }));
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, context: this.buildContext() })
      });
      if (!r.ok) return null;
      const d = await r.json();
      return d.reply ? escapeHtml(d.reply).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>") : null;
    } catch (e) { return null; }
  },

  generateResponse(query) {
    const q = query.toLowerCase().trim();

    // 1. Salutations & Présentation
    if (/^(bonjour|bonsoir|salut|salam|aslema|hello|coucou|aide|aidez-moi)/i.test(q)) {
      return {
        text: `Aslema ! 👋 Je suis ravi de vous accompagner. Je peux vous renseigner sur :
        <ul>
          <li><b>Les procédures consulaires :</b> France (Campus France / TLScontact), Allemagne (Uni-Assist / Sperrkonto), Italie (Universitaly / DSU), Canada (IRCC / CAQ) et Belgique.</li>
          <li><b>Les tests de langue :</b> TCF / DELF à l'IFT, IELTS au British Council, TestDaF au Goethe-Institut.</li>
          <li><b>Le budget & les devises :</b> Conversion en Dinars Tunisiens (TND) et réglementation de la Banque Centrale de Tunisie (BCT).</li>
          <li><b>Le choix de formation :</b> Recommandations selon votre filière et votre moyenne.</li>
        </ul>
        Quelle destination ou filière vous intéresse en priorité ?`,
        actions: [
          { label: "🇫🇷 Étudier en France", query: "Comment postuler en France ?" },
          { label: "🇩🇪 Étudier en Allemagne", query: "Comment étudier en Allemagne ?" },
          { label: "🇨🇦 Étudier au Canada", query: "Comment étudier au Canada ?" },
          { label: "🇮🇹 Étudier en Italie", query: "Comment étudier en Italie ?" }
        ]
      };
    }

    // 2. Campus France & France
    if (q.includes("campus france") || q.includes("etudes en france") || (q.includes("france") && (q.includes("visa") || q.includes("procedure") || q.includes("postuler") || q.includes("entretien")))) {
      return {
        text: `🇫🇷 <b>Procédure officielle pour la France (Campus France Tunisie) :</b><br><br>
        Pour les résidents en Tunisie, la démarche se déroule en plusieurs étapes incontournables :
        <ol>
          <li><b>Compte Études en France :</b> Créez votre compte sur <i>tunisie.campusfrance.org</i> entre octobre et décembre.</li>
          <li><b>Panier de formations :</b> Vous pouvez formuler jusqu'à 7 vœux (max 3 en Licence 1).</li>
          <li><b>Paiement & Entretien :</b> Réglez les frais de dossier (~250 DT) à la BIAT ou UBCI et passez votre entretien pédagogique à l'IFT (Tunis, Sousse ou Sfax).</li>
          <li><b>Validation de l'acceptation :</b> Choisissez votre formation définitive après réponse des universités.</li>
          <li><b>Dépôt de visa :</b> Prenez rendez-vous chez <b>TLScontact Tunis</b> (Les Berges du Lac) avec votre attestation d'acceptation Campus France et vos justificatifs financiers (min. 615 €/mois, soit ~2 060 DT/mois).</li>
        </ol>`,
        actions: [
          { label: "Voir les formations en France", filter: { country: "FR" } },
          { label: "Détails Visa France", view: "visa", country: "FR" },
          { label: "Préparer le TCF à l'IFT", query: "Où passer le TCF en Tunisie ?" }
        ]
      };
    }

    // 3. Allemagne, Uni-Assist & Compte bloqué (Sperrkonto)
    if (q.includes("allemagne") || q.includes("uni-assist") || q.includes("bloqué") || q.includes("sperrkonto") || q.includes("daad") || q.includes("german")) {
      return {
        text: `🇩🇪 <b>Étudier en Allemagne & Compte bloqué (Sperrkonto) :</b><br><br>
        L'Allemagne offre des frais de scolarité quasi gratuits dans les universités publiques, mais les exigences financières et linguistiques sont strictes :
        <ul>
          <li><b>Compte bloqué obligatoire :</b> Pour le visa d'études Type D, vous devez bloquer au minimum <b>11 904 €</b> par an (~40 000 DT) auprès d'un organisme agréé tel que <i>Coracle</i>, <i>Fintiba</i> ou <i>Expatrio</i>. Ce montant vous est reversé à hauteur de 992 €/mois une fois sur place.</li>
          <li><b>Plateforme Uni-Assist :</b> La plupart des universités exigent le passage par <i>uni-assist.de</i> pour vérifier l'équivalence de vos diplômes tunisiens.</li>
          <li><b>Langue :</b> Niveau <b>C1 en allemand (TestDaF 4x4 ou DSH-2)</b> pour les cursus germanophones, ou <b>IELTS 6.5+</b> pour les très nombreux Masters dispensés 100% en anglais (ex: RWTH Aachen, TU Berlin).</li>
          <li><b>Dépôt de visa :</b> Rendez-vous auprès de Visametric ou de l'Ambassade d'Allemagne à Tunis.</li>
        </ul>`,
        actions: [
          { label: "Voir les formations en Allemagne", filter: { country: "DE" } },
          { label: "Guide Visa Allemagne", view: "visa", country: "DE" },
          { label: "Infos TestDaF au Goethe-Institut", query: "Comment passer le TestDaF à Tunis ?" }
        ]
      };
    }

    // 4. Canada & Québec / CAQ
    if (q.includes("canada") || q.includes("quebec") || q.includes("caq") || q.includes("ircc") || q.includes("vfs") || q.includes("montreal")) {
      return {
        text: `🇨🇦 <b>Étudier au Canada & au Québec :</b><br><br>
        Le Canada est très prisé par les étudiants tunisiens pour la qualité de ses diplômes et les perspectives de permis de travail post-diplôme (PTPD) :
        <ol>
          <li><b>Admission officielle :</b> Obtenir une lettre d'admission d'un Établissement d'Enseignement Désigné (EED / DLI) tel que l'Université de Montréal, McGill ou Laval.</li>
          <li><b>Certificat d'Acceptation du Québec (CAQ) :</b> Obligatoire si vos études sont dans la province de Québec. La demande se fait entièrement en ligne sur le portail du MIFI.</li>
          <li><b>Preuves financières solides :</b> Justifier les frais de scolarité de la 1ère année + au moins <b>20 635 $ CAD</b> (~47 000 DT) de frais de subsistance (relevés bancaires sur 4 mois, fiches de paie des garants, allocation BCT).</li>
          <li><b>Biométrie à Tunis :</b> Prise de rendez-vous obligatoire au centre <b>VFS Global Tunis</b> (Les Berges du Lac) pour les empreintes et la photo numérique.</li>
        </ol>`,
        actions: [
          { label: "Voir les formations au Canada", filter: { country: "CA" } },
          { label: "Détails Visa & CAQ Canada", view: "visa", country: "CA" }
        ]
      };
    }

    // 5. Italie & Bourses DSU
    if (q.includes("italie") || q.includes("italien") || q.includes("universitaly") || q.includes("dsu") || q.includes("valeur") || q.includes("dov") || q.includes("polimi")) {
      return {
        text: `🇮🇹 <b>Étudier en Italie & Bourses régionales DSU :</b><br><br>
        L'Italie est une destination d'excellence très économique pour les étudiants tunisiens :
        <ul>
          <li><b>Bourses régionales DSU (Diritto allo Studio Universitario) :</b> Si vos revenus familiaux se situent dans les critères sociaux (ISEE Parificato), vous pouvez obtenir l'<b>exonération totale des frais de scolarité</b>, un <b>logement gratuit en résidence universitaire</b> et jusqu'à <b>7 000 €/an d'allocation</b> !</li>
          <li><b>Pré-inscription Universitaly :</b> Démarche obligatoire sur le portail ministériel <i>universitaly.it</i>.</li>
          <li><b>Déclaration de Valeur (DoV) :</b> Attestation de conformité de vos diplômes tunisiens délivrée par les services consulaires italiens à Tunis (ou attestation CIMEA).</li>
          <li><b>Formations 100% en anglais :</b> Le Politecnico di Milano, Politecnico di Torino et l'Université de Bologne proposent de superbes cursus d'ingénierie et d'économie en anglais avec l'IELTS (6.0).</li>
        </ul>`,
        actions: [
          { label: "Voir les formations en Italie", filter: { country: "IT" } },
          { label: "Guide Visa Italie", view: "visa", country: "IT" }
        ]
      };
    }

    // 6. Belgique & Équivalence CESS
    if (q.includes("belgique") || q.includes("bruxelles") || q.includes("cess") || q.includes("ulb") || q.includes("annexe 32")) {
      return {
        text: `🇧🇪 <b>Étudier en Belgique (Fédération Wallonie-Bruxelles) :</b><br><br>
        <ul>
          <li><b>Équivalence du Baccalauréat (CESS) :</b> Démarche impérative pour les bacheliers tunisiens auprès du Service des Équivalences à Bruxelles (dossier à envoyer impérativement avant le 15 juillet).</li>
          <li><b>Garantie financière (Annexe 32) :</b> Engagement formel de prise en charge par un garant solvable résidant en Belgique ou dans l'UE, ou système de compte bloqué auprès de l'université (environ 803 €/mois).</li>
          <li><b>Frais de scolarité :</b> Modérés comparés à l'Amérique du Nord (~4 175 €/an pour les étudiants hors-UE dans les universités comme l'ULB ou l'UCLouvain).</li>
          <li><b>Dépôt de visa :</b> Rendez-vous chez TLScontact Tunis pour le visa d'études Type D.</li>
        </ul>`,
        actions: [
          { label: "Voir les formations en Belgique", filter: { country: "BE" } },
          { label: "Guide Visa Belgique", view: "visa", country: "BE" }
        ]
      };
    }

    // 7. Banque Centrale de Tunisie (BCT) & Compte en devises
    if (q.includes("bct") || q.includes("banque centrale") || q.includes("virement") || q.includes("devise") || q.includes("dinar") || q.includes("financement") || q.includes("argent")) {
      return {
        text: `🏦 <b>Réglementation de la Banque Centrale de Tunisie (BCT) pour étudiants :</b><br><br>
        En tant qu'étudiant tunisien inscrit dans une université étrangère agréée, vous avez légalement droit au transfert de fonds en devises :
        <ul>
          <li><b>Frais de scolarité :</b> Transférables directement depuis le compte de vos parents en Tunisie vers le compte bancaire de l'université étrangère, sur présentation de l'attestation d'inscription et de la facture officielle.</li>
          <li><b>Frais de subsistance (séjour) :</b> Allocation mensuelle en devises (EUR, CAD) autorisée par la BCT pour payer votre loyer et votre vie quotidienne.</li>
          <li><b>Compte bloqué (Allemagne / Sperrkonto) :</b> La réglementation des changes tunisienne autorise le transfert ponctuel des 11 904 € requis vers Coracle/Fintiba dès réception de la lettre d'admission officielle.</li>
          <li><b>Documents bancaires requis :</b> Copie conforme du passeport, visa d'études, attestation d'inscription définitive et formulaire de transfert délivré par votre banque en Tunisie (BIAT, Attijari, BNA, STB, etc.).</li>
        </ul>`,
        actions: [
          { label: "Simulateur de budget en DT", view: "dash", tab: "bud" },
          { label: "Consulter la FAQ financière", view: "guide" }
        ]
      };
    }

    // 8. Légalisation des diplômes tunisiens
    if (q.includes("légal") || q.includes("legalis") || q.includes("authentif") || q.includes("traduct") || q.includes("belvédère") || q.includes("baladiya") || q.includes("ministere")) {
      return {
        text: `📜 <b>Circuit officiel de légalisation des diplômes en Tunisie :</b><br><br>
        Pour que vos documents académiques soient reconnus par les consulats et universités étrangères :
        <ol>
          <li><b>Municipalité (Baladiya) :</b> Faire des copies certifiées conformes du diplôme du Baccalauréat, des relevés de notes et du diplôme universitaire.</li>
          <li><b>Ministère de tutelle :</b> Authentification par la Direction des examens (pour le Bac) ou au <i>Ministère de l'Enseignement Supérieur (Avenue de France, Tunis)</i>.</li>
          <li><b>Ministère des Affaires Étrangères (MAE) :</b> Légalisation officielle au siège consulaire du MAE situé au <i>Belvédère (Tunis)</i>.</li>
          <li><b>Traduction assermentée :</b> Faire traduire les documents légalisés par un traducteur assermenté inscrit auprès des tribunaux tunisiens (vers le français, anglais, allemand ou italien).</li>
        </ol>`,
        actions: [
          { label: "Voir le guide complet", view: "guide" },
          { label: "Checklist de mes documents", view: "dash", tab: "check" }
        ]
      };
    }

    // 9. Tests de langue (TCF, IELTS, TestDaF, etc.)
    if (q.includes("tcf") || q.includes("delf") || q.includes("ielts") || q.includes("toefl") || q.includes("testdaf") || q.includes("langue") || q.includes("ift") || q.includes("british council") || q.includes("goethe")) {
      return {
        text: `🗣️ <b>Centres d'examens et certifications en Tunisie :</b><br><br>
        Voici les centres officiels agréés pour passer vos tests :
        <ul>
          <li><b>TCF / DELF (Français) :</b> Organisés par l'<b>Institut Français de Tunisie (IFT)</b> à Tunis (Rue de Paris), Sousse et Sfax. Comptez environ 380 à 450 DT. Le DELF B2 est valable à vie !</li>
          <li><b>IELTS Academic (Anglais) :</b> Organisé par le <b>British Council Tunisie</b> (Les Berges du Lac). Tarif : ~750 DT. Résultats en 3 à 5 jours sur ordinateur.</li>
          <li><b>TOEFL iBT (Anglais) :</b> Organisé par <b>Amideast Tunisie</b> (Tunis - Cité El Khadra et Sousse). Coût : ~220 USD (~680 DT).</li>
          <li><b>TestDaF (Allemand) :</b> Organisé par le <b>Goethe-Institut Tunis</b> (Lafayette). Environ 580 DT. Niveau C1 exigé pour l'Allemagne.</li>
        </ul>
        💡 <i>Conseil :</i> Réservez votre session 2 mois à l'avance, les places partent très rapidement entre octobre et janvier !`,
        actions: [
          { label: "Voir le tableau complet des tests", view: "tests" }
        ]
      };
    }

    // 10. Formations en Informatique & IA
    if (q.includes("informatique") || q.includes("ia") || q.includes("intelligence artificielle") || q.includes("software") || q.includes("data") || q.includes("ordinateur")) {
      const infoProgs = PROGRAMS.filter(p => p.field === "Informatique & IA").slice(0, 4);
      return {
        text: `💻 <b>Excellentes formations en Informatique & IA dans notre catalogue :</b><br><br>
        Voici une sélection de programmes réputés particulièrement adaptés aux étudiants tunisiens :
        <ul>
          ${infoProgs.map(p => {
            const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
            const c = COUNTRIES[u.country];
            return `<li><b>${p.name}</b> (${u.name} · ${c.flag} ${c.name}) — <i>${p.level}, Frais : ${BudgetService.format(p.feePerYear, p.currency)}/an</i></li>`;
          }).join('')}
        </ul>
        Cliquez sur un programme pour consulter sa fiche détaillée et ses conditions d'admission.`,
        actions: [
          ...infoProgs.slice(0, 3).map(p => ({
            label: `🔍 ${p.name.split('—')[0].substring(0, 26)}...`,
            programId: p.id
          })),
          { label: "Voir tout le catalogue Informatique", filter: { field: "Informatique & IA" } }
        ]
      };
    }

    // 11. Formations en Ingénierie & Technologie
    if (q.includes("ingénieur") || q.includes("ingénierie") || q.includes("mecanique") || q.includes("electrique") || q.includes("genie") || q.includes("insa")) {
      const ingProgs = PROGRAMS.filter(p => p.field === "Ingénierie & Technologie").slice(0, 4);
      return {
        text: `⚙️ <b>Cursus d'Ingénierie d'élite :</b><br><br>
        Très convoités par les étudiants des classes préparatoires et des licences en Tunisie :
        <ul>
          ${ingProgs.map(p => {
            const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
            const c = COUNTRIES[u.country];
            return `<li><b>${p.name}</b> (${u.name} · ${c.flag} ${c.name}) — <i>Moyenne indicative : ${p.minAverage}/20</i></li>`;
          }).join('')}
        </ul>`,
        actions: [
          ...ingProgs.slice(0, 3).map(p => ({
            label: `🔍 ${p.name.substring(0, 26)}...`,
            programId: p.id
          })),
          { label: "Filtrer l'ingénierie", filter: { field: "Ingénierie & Technologie" } }
        ]
      };
    }

    // 12. Formations en Gestion & Finance
    if (q.includes("gestion") || q.includes("finance") || q.includes("business") || q.includes("economie") || q.includes("management") || q.includes("hec")) {
      const bizProgs = PROGRAMS.filter(p => p.field === "Gestion & Finance").slice(0, 3);
      return {
        text: `📊 <b>Cursus en Gestion, Management & Finance :</b><br><br>
        Des programmes triplement accrédités pour propulser votre carrière internationale :
        <ul>
          ${bizProgs.map(p => {
            const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
            const c = COUNTRIES[u.country];
            return `<li><b>${p.name}</b> (${u.name} · ${c.flag} ${c.name})</li>`;
          }).join('')}
        </ul>`,
        actions: [
          ...bizProgs.map(p => ({
            label: `🔍 ${p.name.substring(0, 26)}...`,
            programId: p.id
          })),
          { label: "Filtrer Gestion & Finance", filter: { field: "Gestion & Finance" } }
        ]
      };
    }

    // 13. Score de compatibilité
    if (q.includes("score") || q.includes("compatibilité") || q.includes("chance") || q.includes("admissi")) {
      return {
        text: `🎯 <b>Comment est calculé votre score de compatibilité StudyWay ?</b><br><br>
        Notre algorithme évalue la cohérence de votre projet sur <b>100 points</b> :
        <ul>
          <li><b>Pays de prédilection (20 pts) :</b> Correspondance avec vos choix géographiques.</li>
          <li><b>Niveau d'études (15 pts) :</b> Licence, Master, Ingénieur.</li>
          <li><b>Domaine d'études (10 pts) :</b> Adéquation de la filière.</li>
          <li><b>Moyenne académique /20 (20 pts) :</b> Comparaison entre votre moyenne tunisienne et la sélectivité requise.</li>
          <li><b>Niveau linguistique (20 pts) :</b> Respect des seuils CECRL (B2, C1).</li>
          <li><b>Budget financier (15 pts) :</b> Capacité à assumer les frais et le coût de vie.</li>
        </ul>
        💡 <i>Pour afficher vos scores en direct sur toutes les formations, remplissez simplement votre profil dans votre espace personnel !</i>`,
        actions: [
          { label: "Remplir mon profil académique", view: "dash", tab: "profil" },
          { label: "Explorer le catalogue", view: "search" }
        ]
      };
    }

    // 14. Bourses
    if (q.includes("bourse") || q.includes("bourses") || q.includes("aide financière") || q.includes("gratuit")) {
      return {
        text: `🎁 <b>Bourses d'études accessibles aux étudiants tunisiens :</b><br><br>
        <ul>
          <li><b>France 🇫🇷 :</b> Bourses France Excellence Eiffel (Master & Doctorat), bourses du gouvernement français (BGF), bourses de mobilité de l'Institut Français de Tunisie (IFT) et Aides au Logement CAF/APL (accessibles à tous).</li>
          <li><b>Italie 🇮🇹 :</b> Bourses régionales <b>DSU</b> (ex: ER.GO à Bologne, EDISU à Turin, DSU Milan) : elles offrent le logement universitaire gratuit + exonération complète des droits + jusqu'à 7 000 €/an !</li>
          <li><b>Allemagne 🇩🇪 :</b> Bourses du <b>DAAD</b> (DAAD Tunis) et Deutschlandstipendium (300 €/mois).</li>
          <li><b>Canada 🇨🇦 :</b> Bourses d'exemption des frais majorés au Québec pour les étudiants francophones dans les programmes prioritaires (Génie, Informatique).</li>
        </ul>`,
        actions: [
          { label: "Guide Visa & Bourses", view: "visa" },
          { label: "FAQ du Guide", view: "guide" }
        ]
      };
    }

    // 15. Fallback par défaut intelligent
    return {
      text: `Je comprends votre question. Pour vous apporter la réponse la plus précise possible concernant votre projet d'études depuis la Tunisie, voici les thématiques les plus consultées :<br><br>
      • <b>Procédures pays :</b> Campus France, Uni-Assist (Allemagne), Universitaly (Italie), CAQ (Québec).<br>
      • <b>Finances :</b> Compte bloqué (Sperrkonto), allocation Banque Centrale de Tunisie (BCT), budget en Dinars.<br>
      • <b>Certifications :</b> TCF à l'IFT, IELTS au British Council, TestDaF au Goethe-Institut.<br>
      • <b>Candidature :</b> Légalisation des diplômes au Belvédère, équivalences et calcul du score de compatibilité.`,
      actions: [
        { label: "🇫🇷 Procédure Campus France", query: "Comment fonctionne Campus France Tunisie ?" },
        { label: "🇩🇪 Compte bloqué Allemagne", query: "Quel est le montant du compte bloqué en Allemagne ?" },
        { label: "🇨🇦 Permis d'études Canada", query: "Comment obtenir le permis d'études pour le Canada ?" },
        { label: "📜 Légalisation des diplômes", query: "Comment faire légaliser mes diplômes en Tunisie ?" },
        { label: "🔍 Trouver une formation", view: "search" }
      ]
    };
  },

  renderWidget() {
    let widgetEl = document.getElementById("chatbot-widget-container");
    if (!widgetEl) {
      widgetEl = document.createElement("div");
      widgetEl.id = "chatbot-widget-container";
      document.body.appendChild(widgetEl);
    }

    widgetEl.innerHTML = `
      <!-- Floating Launcher Button -->
      <div class="chatbot-launcher" id="chatbot-launcher" onclick="window.app.chatbot.toggle()">
        <div class="chatbot-launcher-icon">
          🎓
          <span class="chatbot-launcher-badge"></span>
        </div>
        <div class="chatbot-launcher-text">
          Conseiller IA
        </div>
      </div>

      <!-- Chatbot Window -->
      <div class="chatbot-window ${this.isOpen ? '' : 'hidden'}" id="chatbot-window">
        <!-- Header -->
        <div class="chatbot-header">
          <div class="chatbot-header-left">
            <div class="chatbot-avatar">👨🏻‍🎓</div>
            <div class="chatbot-title-box">
              <div class="chatbot-title">Mohamed Salah · Conseiller StudyWay</div>
              <div class="chatbot-status">En ligne · Spécialiste Tunisie</div>
            </div>
          </div>
          <div class="chatbot-header-actions">
            <button class="chatbot-btn-header" onclick="window.app.chatbot.clearHistory()" title="Effacer la conversation">
              🗑️
            </button>
            <button class="chatbot-btn-header" onclick="window.app.chatbot.close()" title="Fermer">
              ✕
            </button>
          </div>
        </div>

        <!-- Messages Area -->
        <div class="chatbot-messages" id="chatbot-messages">
          <!-- Populated by renderMessages -->
        </div>

        <!-- Quick Suggestions Strip -->
        <div class="chatbot-suggestions" id="chatbot-suggestions">
          ${replaceFlagsInHtml(`
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment fonctionne Campus France Tunisie ?')">🇫🇷 Campus France</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Quel est le montant du compte bloqué en Allemagne ?')">🇩🇪 Compte bloqué</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment étudier au Canada et obtenir le CAQ ?')">🇨🇦 Canada & CAQ</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment obtenir les bourses DSU en Italie ?')">🇮🇹 Bourses Italie</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment transférer mon allocation études avec la BCT ?')">🏦 Banque Centrale (BCT)</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment faire légaliser mes diplômes tunisiens ?')">📜 Légalisation diplômes</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Où passer le TCF ou le DELF en Tunisie ?')">🗣️ TCF à l'IFT</button>
          `)}
        </div>

        <!-- Input Footer -->
        <div class="chatbot-footer">
          <form class="chatbot-input-row" onsubmit="window.app.chatbot.handleInputSubmit(event)">
            <input 
              type="text" 
              class="chatbot-input" 
              id="chatbot-input"
              placeholder="Posez votre question (visa, bourse, budget, TCF...)"
              autocomplete="off"
            >
            <button type="submit" class="chatbot-send-btn" title="Envoyer">
              ➤
            </button>
          </form>
        </div>
      </div>
    `;

    this.renderMessages();
  },

  renderMessages() {
    const container = document.getElementById("chatbot-messages");
    if (!container) return;

    container.innerHTML = this.messages.map((m, idx) => {
      const isBot = m.sender === "bot";
      return `
        <div class="chat-msg ${m.sender}">
          ${isBot ? '<div class="chatbot-avatar" style="width: 28px; height: 28px; font-size: 0.95rem; align-self: flex-end;">👨🏻‍🎓</div>' : ''}
          <div class="chat-bubble">
            <div>${replaceFlagsInHtml(m.text)}</div>
            ${m.actions && m.actions.length ? `
              <div class="chat-actions">
                ${m.actions.map(act => {
                  if (act.query) {
                    return `<button class="chat-action-btn" onclick="window.app.chatbot.sendMessage('${escapeQuotes(act.query)}')">${replaceFlagsInHtml(escapeHtml(act.label))}</button>`;
                  } else if (act.programId) {
                    return `<button class="chat-action-btn" onclick="window.app.showProgramDetail(${act.programId}); window.app.chatbot.close();">${replaceFlagsInHtml(escapeHtml(act.label))}</button>`;
                  } else if (act.filter) {
                    return `<button class="chat-action-btn" onclick="window.app.setSearchFilter(${JSON.stringify(act.filter).replace(/"/g, '&quot;')}); window.app.navigate('search'); window.app.chatbot.close();">${replaceFlagsInHtml(escapeHtml(act.label))}</button>`;
                  } else if (act.view) {
                    return `<button class="chat-action-btn" onclick="window.app.navigate('${act.view}', '${act.tab || act.country || ''}'); window.app.chatbot.close();">${replaceFlagsInHtml(escapeHtml(act.label))}</button>`;
                  }
                  return '';
                }).join('')}
              </div>
            ` : ''}
            <div class="chat-time">${m.time}</div>
          </div>
        </div>
      `;
    }).join('');
  },

  renderTypingIndicator() {
    const container = document.getElementById("chatbot-messages");
    if (!container) return;

    // Remove existing if any
    const existing = document.getElementById("typing-indicator-box");
    if (existing) existing.remove();

    if (this.isTyping) {
      const typingEl = document.createElement("div");
      typingEl.className = "chat-msg bot";
      typingEl.id = "typing-indicator-box";
      typingEl.innerHTML = `
        <div class="chatbot-avatar" style="width: 28px; height: 28px; font-size: 0.95rem; align-self: flex-end;">👨🏻‍🎓</div>
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      `;
      container.appendChild(typingEl);
      this.scrollToBottom();
    }
  },

  handleInputSubmit(e) {
    e.preventDefault();
    const input = document.getElementById("chatbot-input");
    if (!input) return;
    const text = input.value;
    input.value = "";
    this.sendMessage(text);
  }
};

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function escapeQuotes(str) {
  return String(str ?? "").replace(/'/g, "\\'").replace(/"/g, '&quot;');
}
