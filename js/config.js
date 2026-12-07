/**
 * StudyWay Tunisia - Global Configuration & Constants
 */

export const CONFIG = {
  APP_NAME: "StudyWay",
  TAGLINE: "Étudier à l'étranger depuis la Tunisie",
  VERSION: "2.0.0",

  // Exchange Rates (TND baseline)
  // 1 EUR ≈ 3.35 TND | 1 CAD ≈ 2.28 TND
  EXCHANGE_RATES: {
    EUR_TO_TND: 3.35,
    CAD_TO_TND: 2.28,
    EUR_TO_CAD: 1.47,
    TND_TO_EUR: 1 / 3.35,
    TND_TO_CAD: 1 / 2.28
  },

  DEFAULT_CURRENCY: "EUR", // 'EUR' or 'TND'

  // CEFR Language Proficiency Levels
  LANGUAGE_LEVELS: ["A1", "A2", "B1", "B2", "C1", "C2"],

  LANGUAGE_NAMES: {
    fr: "Français",
    en: "Anglais",
    de: "Allemand",
    it: "Italien"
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
