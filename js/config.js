/**
 * StudyWay Tunisia - Global Configuration, Exchange Rates & Crisp Inline SVG Flags
 */

const FLAG_SVGS = {
  TN: `<rect width="24" height="16" fill="#E70013"/><circle cx="12" cy="8" r="4.5" fill="#fff"/><circle cx="12.7" cy="8" r="3.4" fill="#E70013"/><circle cx="13.7" cy="8" r="2.7" fill="#fff"/><polygon points="13.9,6.4 14.3,7.5 15.4,7.5 14.5,8.2 14.8,9.3 13.9,8.6 13,9.3 13.3,8.2 12.4,7.5 13.5,7.5" fill="#E70013"/>`,
  FR: `<rect width="8" height="16" fill="#002395"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ED2939"/>`,
  DE: `<rect width="24" height="5.33" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#DD0000"/><rect y="10.67" width="24" height="5.33" fill="#FFCE00"/>`,
  IT: `<rect width="8" height="16" fill="#009246"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#CE2B37"/>`,
  CA: `<rect width="6" height="16" fill="#D80621"/><rect x="6" width="12" height="16" fill="#fff"/><rect x="18" width="6" height="16" fill="#D80621"/><polygon points="12,3.2 13,5.6 14.6,5 13.9,7.3 15.6,7.1 14.8,8.5 15.4,9.6 12.6,9.4 12.6,12.5 11.4,12.5 11.4,9.4 8.6,9.6 9.2,8.5 8.4,7.1 10.1,7.3 9.4,5 11,5.6" fill="#D80621"/>`,
  BE: `<rect width="8" height="16" fill="#000"/><rect x="8" width="8" height="16" fill="#FAE042"/><rect x="16" width="8" height="16" fill="#ED2939"/>`,
  NL: `<rect width="24" height="5.33" fill="#AE1C28"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#21468B"/>`,
  GB: `<rect width="24" height="16" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#fff" stroke-width="3"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" stroke-width="1.4"/><path d="M12,0 V16 M0,8 H24" stroke="#fff" stroke-width="5"/><path d="M12,0 V16 M0,8 H24" stroke="#C8102E" stroke-width="3"/>`,
  ES: `<rect width="24" height="4" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/><rect y="12" width="24" height="4" fill="#AA151B"/><rect x="5" y="5.5" width="3" height="5" rx="1" fill="#AA151B"/>`,
  CH: `<rect width="24" height="16" fill="#D52B1E"/><rect x="10" y="3.2" width="4" height="9.6" fill="#fff"/><rect x="7.2" y="6" width="9.6" height="4" fill="#fff"/>`,
  TR: `<rect width="24" height="16" fill="#E30A17"/><circle cx="10" cy="8" r="4.2" fill="#fff"/><circle cx="11.2" cy="8" r="3.3" fill="#E30A17"/><polygon points="14.2,6.5 14.6,7.6 15.7,7.6 14.8,8.3 15.1,9.4 14.2,8.7 13.3,9.4 13.6,8.3 12.7,7.6 13.8,7.6" fill="#fff"/>`,
  RO: `<rect width="8" height="16" fill="#002B7F"/><rect x="8" width="8" height="16" fill="#FCD116"/><rect x="16" width="8" height="16" fill="#CE1126"/>`,
  PL: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#DC143C"/>`,
  PT: `<rect width="9" height="16" fill="#006600"/><rect x="9" width="15" height="16" fill="#FF0000"/><circle cx="9" cy="8" r="3.2" fill="#FFCC00" stroke="#003399" stroke-width="0.9"/>`,
  HU: `<rect width="24" height="5.33" fill="#CD2A3E"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#436F4D"/>`,
  IE: `<rect width="8" height="16" fill="#169B62"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#FF883E"/>`,
  SE: `<rect width="24" height="16" fill="#006AA7"/><rect x="7" width="3" height="16" fill="#FECC00"/><rect y="6.5" width="24" height="3" fill="#FECC00"/>`,
  AT: `<rect width="24" height="5.33" fill="#ED2939"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#ED2939"/>`,
  FI: `<rect width="24" height="16" fill="#fff"/><rect x="7" width="3.2" height="16" fill="#003580"/><rect y="6.4" width="24" height="3.2" fill="#003580"/>`,
  DK: `<rect width="24" height="16" fill="#C60C30"/><rect x="7" width="2.8" height="16" fill="#fff"/><rect y="6.6" width="24" height="2.8" fill="#fff"/>`,
  LU: `<rect width="24" height="5.33" fill="#EF3340"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#00A3E0"/>`,
  NO: `<rect width="24" height="16" fill="#BA0C2F"/><rect x="6.5" width="4" height="16" fill="#fff"/><rect y="6" width="24" height="4" fill="#fff"/><rect x="7.5" width="2" height="16" fill="#00205B"/><rect y="7" width="24" height="2" fill="#00205B"/>`,
  CN: `<rect width="24" height="16" fill="#DE2910"/><polygon points="4.8,2.5 5.4,4.3 7.2,4.3 5.7,5.4 6.3,7.2 4.8,6.1 3.3,7.2 3.9,5.4 2.4,4.3 4.2,4.3" fill="#FFDE00"/><circle cx="9" cy="2.6" r="0.8" fill="#FFDE00"/><circle cx="10.5" cy="4.4" r="0.8" fill="#FFDE00"/><circle cx="10.2" cy="6.6" r="0.8" fill="#FFDE00"/><circle cx="8.6" cy="8.1" r="0.8" fill="#FFDE00"/>`,
  JP: `<rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="4.6" fill="#BC002D"/>`,
  KR: `<rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="3.8" fill="#CD2E3A"/><path d="M8.2,8 A3.8,3.8 0 0,0 15.8,8 A1.9,1.9 0 0,1 12,8 A1.9,1.9 0 0,0 8.2,8 Z" fill="#0047A0"/><path d="M3,3 L5.5,5 M4.2,2.2 L6.7,4.2 M18.5,11.8 L21,13.8 M17.3,12.8 L19.8,14.8 M18.5,4.2 L21,2.2 M3,13 L5.5,11" stroke="#141210" stroke-width="1"/>`,
  AE: `<rect width="6" height="16" fill="#FF0000"/><rect x="6" width="18" height="5.33" fill="#00732F"/><rect x="6" y="5.33" width="18" height="5.34" fill="#fff"/><rect x="6" y="10.67" width="18" height="5.33" fill="#000"/>`,
  QA: `<rect width="24" height="16" fill="#8D1B3D"/><polygon points="0,0 7.2,0 9,1.3 7.2,2.6 9,4 7.2,5.3 9,6.6 7.2,8 9,9.3 7.2,10.6 9,12 7.2,13.3 9,14.6 7.2,16 0,16" fill="#fff"/>`,
  MY: `<rect width="24" height="16" fill="#fff"/><rect y="2" width="24" height="2" fill="#CC0001"/><rect y="6" width="24" height="2" fill="#CC0001"/><rect y="10" width="24" height="2" fill="#CC0001"/><rect y="14" width="24" height="2" fill="#CC0001"/><rect width="12" height="9" fill="#010066"/><circle cx="5.2" cy="4.5" r="2.6" fill="#FFCC00"/><circle cx="6.1" cy="4.5" r="2.1" fill="#010066"/><circle cx="7.8" cy="4.5" r="1.1" fill="#FFCC00"/>`,
  US: `<rect width="24" height="16" fill="#fff"/><rect y="0" width="24" height="2.3" fill="#B22234"/><rect y="4.6" width="24" height="2.3" fill="#B22234"/><rect y="9.2" width="24" height="2.3" fill="#B22234"/><rect y="13.7" width="24" height="2.3" fill="#B22234"/><rect width="11" height="8.8" fill="#3C3B6E"/><circle cx="3" cy="2.5" r="0.7" fill="#fff"/><circle cx="6" cy="2.5" r="0.7" fill="#fff"/><circle cx="9" cy="2.5" r="0.7" fill="#fff"/><circle cx="4.5" cy="4.6" r="0.7" fill="#fff"/><circle cx="7.5" cy="4.6" r="0.7" fill="#fff"/><circle cx="3" cy="6.7" r="0.7" fill="#fff"/><circle cx="6" cy="6.7" r="0.7" fill="#fff"/><circle cx="9" cy="6.7" r="0.7" fill="#fff"/>`,
  AU: `<rect width="24" height="16" fill="#00008B"/><rect width="11" height="8" fill="#012169"/><path d="M0,0 L11,8 M11,0 L0,8" stroke="#fff" stroke-width="1.5"/><path d="M5.5,0 V8 M0,4 H11" stroke="#fff" stroke-width="2.4"/><path d="M5.5,0 V8 M0,4 H11" stroke="#C8102E" stroke-width="1.3"/><circle cx="5.5" cy="12" r="1.4" fill="#fff"/><circle cx="18" cy="4" r="1" fill="#fff"/><circle cx="16" cy="8" r="0.9" fill="#fff"/><circle cx="20.5" cy="7.5" r="0.9" fill="#fff"/><circle cx="18" cy="12.5" r="1.1" fill="#fff"/>`
};

const EMOJI_TO_CODE = {
  "🇹🇳": "TN", "🇫🇷": "FR", "🇩🇪": "DE", "🇮🇹": "IT", "🇨🇦": "CA", "🇧🇪": "BE",
  "🇳🇱": "NL", "🇬🇧": "GB", "🇪🇸": "ES", "🇨🇭": "CH", "🇹🇷": "TR", "🇷🇴": "RO",
  "🇵🇱": "PL", "🇵🇹": "PT", "🇭🇺": "HU", "🇮🇪": "IE", "🇸🇪": "SE", "🇦🇹": "AT",
  "🇫🇮": "FI", "🇩🇰": "DK", "🇱🇺": "LU", "🇳🇴": "NO", "🇨🇳": "CN", "🇯🇵": "JP",
  "🇰🇷": "KR", "🇦🇪": "AE", "🇶🇦": "QA", "🇲🇾": "MY", "🇺🇸": "US", "🇦🇺": "AU"
};

export function renderFlag(codeOrEmoji, size = 20) {
  const code = EMOJI_TO_CODE[codeOrEmoji] || String(codeOrEmoji || "").toUpperCase();
  const svgBody = FLAG_SVGS[code];
  if (!svgBody) return `<span>${codeOrEmoji || ""}</span>`;
  const w = Number(size) || 20;
  const h = Math.round(w * 2 / 3);
  return `<span class="sw-flag" aria-label="${code}"><svg viewBox="0 0 24 16" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${svgBody}</svg></span>`;
}

export function replaceFlagsInHtml(html) {
  return String(html || "").replace(
    /🇹🇳|🇫🇷|🇩🇪|🇮🇹|🇨🇦|🇧🇪|🇳🇱|🇬🇧|🇪🇸|🇨🇭|🇹🇷|🇷🇴|🇵🇱|🇵🇹|🇭🇺|🇮🇪|🇸🇪|🇦🇹|🇫🇮|🇩🇰|🇱🇺|🇳🇴|🇨🇳|🇯🇵|🇰🇷|🇦🇪|🇶🇦|🇲🇾|🇺🇸|🇦🇺/g,
    m => renderFlag(m, 18)
  );
}

export const CONFIG = {
  APP_NAME: "StudyWay",
  TAGLINE: "Étudier à l'étranger depuis la Tunisie",
  VERSION: "2.1.0",

  // Exchange Rates (TND baseline - BCT indicative)
  EXCHANGE_RATES: {
    EUR_TO_TND: 3.35,
    CAD_TO_TND: 2.28,
    GBP_TO_TND: 3.95,
    CHF_TO_TND: 3.55,
    USD_TO_TND: 3.10,
    AUD_TO_TND: 2.02,
    SEK_TO_TND: 0.295,
    NOK_TO_TND: 0.29,
    EUR_TO_CAD: 1.47,
    TND_TO_EUR: 1 / 3.35,
    TND_TO_CAD: 1 / 2.28,
    TND_TO_GBP: 1 / 3.95,
    TND_TO_CHF: 1 / 3.55,
    TND_TO_USD: 1 / 3.10,
    TND_TO_AUD: 1 / 2.02,
    TND_TO_SEK: 1 / 0.295,
    TND_TO_NOK: 1 / 0.29
  },

  DEFAULT_CURRENCY: "EUR", // 'EUR' or 'TND'

  // CEFR Language Proficiency Levels
  LANGUAGE_LEVELS: ["A1", "A2", "B1", "B2", "C1", "C2"],

  LANGUAGE_NAMES: {
    fr: "Français",
    en: "Anglais",
    de: "Allemand",
    it: "Italien",
    es: "Espagnol",
    tr: "Turc"
  },

  STUDY_LEVELS: [
    "Licence",
    "Master",
    "Cycle d'Ingénieur",
    "Doctorat"
  ],

  FIELDS_OF_STUDY: [
    "Informatique & IA",
    "Ingénierie & Technologie",
    "Gestion & Finance",
    "Sciences de la Santé & Bio",
    "Architecture & Design",
    "Droit & Sciences Politiques"
  ],

  // Common application document checklist items for Tunisian candidates
  COMMON_DOCS: [
    "Passeport tunisien valide (validité > 6 mois après la fin du séjour)",
    "Relevés de notes du Baccalauréat et diplôme du Bac (originaux + copies conformes)",
    "Relevés de notes universitaires de toutes les années d'études supérieures",
    "Attestation de réussite ou diplôme universitaire (Licence/Master/Ingénieur)",
    "Traductions assermentées en français / anglais / allemand selon le pays",
    "Curriculum Vitae (CV) au format européen (Europass) ou canadien",
    "Lettre(s) de motivation rédigée(s) et personnalisée(s)",
    "Attestations officielles de tests de langues (TCF, IELTS, TestDaF...)",
    "Lettres de recommandation académiques ou professionnelles (2 recommandées)",
    "Photos d'identité conformes aux normes consulaires (format visa)",
    "Attestation de prise en charge financière ou relevé de compte bancaire / compte bloqué",
    "Justificatif d'hébergement pour les premiers mois (Cité U, attestation d'accueil ou réservation)"
  ],

  APPLICATION_STATUSES: [
    "Brouillon",
    "Dossier déposé",
    "Entretien passé",
    "En examen par l'université",
    "Acceptée (Offre reçue)",
    "Refusée",
    "Visa demandé",
    "Visa accordé ✈️"
  ]
};
