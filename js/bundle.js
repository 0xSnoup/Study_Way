(function() {
'use strict';

// --- File: js/config.js ---
/**
 * StudyWay Tunisia - Global Configuration & Constants
 */
const CONFIG = {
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


// --- File: js/data/sources.js ---
/**
 * StudyWay Tunisia - Official Data Sources & Government Portals
 */
const SOURCES = [
  {
    id: "s_cf_tn",
    name: "Campus France Tunisie",
    url: "https://www.tunisie.campusfrance.org",
    type: "Portail officiel (Tunisie)",
    desc: "Procédure obligatoire Études en France pour les candidats résidant en Tunisie.",
    country: "FR",
    verifiedAt: "2026-09-15"
  },
  {
    id: "s_tls_fr",
    name: "TLScontact Tunisie (Visas France)",
    url: "https://fr.tlscontact.com/tn/TUN/index.php",
    type: "Centre de visas",
    desc: "Prise de rendez-vous et dépôt des demandes de visa étudiant pour la France.",
    country: "FR",
    verifiedAt: "2026-09-10"
  },
  {
    id: "s_de",
    name: "DAAD Tunisie (Bureau d'information Tunis)",
    url: "https://www.daad.tn",
    type: "Organisme officiel",
    desc: "Office allemand d'échanges universitaires et bourses d'études pour la Tunisie.",
    country: "DE",
    verifiedAt: "2026-09-01"
  },
  {
    id: "s_uni_assist",
    name: "uni-assist e.V.",
    url: "https://www.uni-assist.de",
    type: "Plateforme d'admission",
    desc: "Service d'évaluation des diplômes et de candidature pour les universités allemandes.",
    country: "DE",
    verifiedAt: "2026-08-20"
  },
  {
    id: "s_de_amb",
    name: "Ambassade d'Allemagne à Tunis",
    url: "https://tunis.diplo.de/tn-fr/service/visa-einreise",
    type: "Ambassade / Consulat",
    desc: "Dépôt des demandes de visa national d'études (Visametric / rendez-vous ambassade).",
    country: "DE",
    verifiedAt: "2026-09-05"
  },
  {
    id: "s_it",
    name: "Universitaly",
    url: "https://www.universitaly.it",
    type: "Portail officiel ministériel",
    desc: "Portail du ministère italien de l'Enseignement supérieur pour la pré-inscription.",
    country: "IT",
    verifiedAt: "2026-08-15"
  },
  {
    id: "s_ca",
    name: "IRCC Canada (Immigration, Réfugiés et Citoyenneté)",
    url: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada.html",
    type: "Gouvernement du Canada",
    desc: "Permis d'études, données biométriques et exigences financières officielles.",
    country: "CA",
    verifiedAt: "2026-09-12"
  },
  {
    id: "s_vfs_ca",
    name: "VFS Global Tunis (Canada)",
    url: "https://visa.vfsglobal.com/tun/fr/can",
    type: "Centre de collecte biométrique",
    desc: "Centre de réception des demandes de visa et collecte des empreintes à Tunis.",
    country: "CA",
    verifiedAt: "2026-08-10"
  },
  {
    id: "s_quebec",
    name: "Gouvernement du Québec (CAQ Études)",
    url: "https://www.quebec.ca/education/etudier-quebec/obtenir-autorisations-legales",
    type: "Gouvernement provincial",
    desc: "Certificat d'acceptation du Québec (CAQ) obligatoire pour étudier au Québec.",
    country: "CA",
    verifiedAt: "2026-08-25"
  },
  {
    id: "s_be",
    name: "Enseignement supérieur en Fédération Wallonie-Bruxelles",
    url: "https://www.studyinbelgium.be",
    type: "Organisme officiel",
    desc: "Équivalences de diplômes et études universitaires en Belgique francophone.",
    country: "BE",
    verifiedAt: "2026-07-30"
  },
  {
    id: "s_bct",
    name: "Banque Centrale de Tunisie (BCT)",
    url: "https://www.bct.gov.tn",
    type: "Institution financière",
    desc: "Réglementation sur le transfert des allocations d'études pour étudiants à l'étranger.",
    country: "TN",
    verifiedAt: "2026-09-18"
  },
  {
    id: "s_nl",
    name: "IND Pays-Bas",
    url: "https://ind.nl/en",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "NL",
    verifiedAt: ""
  },
  {
    id: "s_gb",
    name: "GOV.UK Student visa",
    url: "https://www.gov.uk/student-visa",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "GB",
    verifiedAt: ""
  },
  {
    id: "s_es",
    name: "Ministère des Affaires étrangères d'Espagne",
    url: "https://www.exteriores.gob.es",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "ES",
    verifiedAt: ""
  },
  {
    id: "s_ch",
    name: "Secrétariat d'État aux migrations (SEM)",
    url: "https://www.sem.admin.ch",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "CH",
    verifiedAt: ""
  },
  {
    id: "s_tr",
    name: "Türkiye Bursları",
    url: "https://www.turkiyeburslari.gov.tr",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "TR",
    verifiedAt: ""
  },
  {
    id: "s_ro",
    name: "Ministère roumain de l'Éducation",
    url: "https://www.edu.ro",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "RO",
    verifiedAt: ""
  },
  {
    id: "s_pl",
    name: "NAWA Pologne",
    url: "https://nawa.gov.pl",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "PL",
    verifiedAt: ""
  },
  {
    id: "s_pt",
    name: "DGES Portugal",
    url: "https://www.dges.gov.pt",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "PT",
    verifiedAt: ""
  },
  {
    id: "s_hu",
    name: "Stipendium Hungaricum",
    url: "https://stipendiumhungaricum.hu",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "HU",
    verifiedAt: ""
  },
  {
    id: "s_ie",
    name: "Source officielle — Irlande",
    url: "https://www.irishimmigration.ie",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "IE",
    verifiedAt: ""
  },
  {
    id: "s_se",
    name: "Source officielle — Suède",
    url: "https://www.migrationsverket.se",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "SE",
    verifiedAt: ""
  },
  {
    id: "s_at",
    name: "Source officielle — Autriche",
    url: "https://www.oead.at",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "AT",
    verifiedAt: ""
  },
  {
    id: "s_fi",
    name: "Source officielle — Finlande",
    url: "https://migri.fi",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "FI",
    verifiedAt: ""
  },
  {
    id: "s_dk",
    name: "Source officielle — Danemark",
    url: "https://www.nyidanmark.dk",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "DK",
    verifiedAt: ""
  },
  {
    id: "s_lu",
    name: "Source officielle — Luxembourg",
    url: "https://men.public.lu",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "LU",
    verifiedAt: ""
  },
  {
    id: "s_no",
    name: "Source officielle — Norvège",
    url: "https://www.udi.no",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "NO",
    verifiedAt: ""
  },
  {
    id: "s_cn",
    name: "Source officielle — Chine",
    url: "https://www.campuschina.org",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "CN",
    verifiedAt: ""
  },
  {
    id: "s_jp",
    name: "Source officielle — Japon",
    url: "https://www.studyinjapan.go.jp",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "JP",
    verifiedAt: ""
  },
  {
    id: "s_kr",
    name: "Source officielle — Corée du Sud",
    url: "https://www.studyinkorea.go.kr",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "KR",
    verifiedAt: ""
  },
  {
    id: "s_ae",
    name: "Source officielle — Émirats arabes unis",
    url: "https://icp.gov.ae",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "AE",
    verifiedAt: ""
  },
  {
    id: "s_qa",
    name: "Source officielle — Qatar",
    url: "https://www.moi.gov.qa",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "QA",
    verifiedAt: ""
  },
  {
    id: "s_my",
    name: "Source officielle — Malaisie",
    url: "https://educationmalaysia.gov.my",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "MY",
    verifiedAt: ""
  },
  {
    id: "s_us",
    name: "Source officielle — États-Unis",
    url: "https://travel.state.gov",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "US",
    verifiedAt: ""
  },
  {
    id: "s_au",
    name: "Source officielle — Australie",
    url: "https://immi.homeaffairs.gov.au",
    type: "Source officielle",
    desc: "Conditions d'entrée et d'études (à vérifier).",
    country: "AU",
    verifiedAt: ""
  }
];


// --- File: js/data/countries.js ---
/**
 * StudyWay Tunisia - Country Profiles & Administrative Procedures
 */
const COUNTRIES = {
  FR: {
    code: "FR",
    name: "France",
    flag: "🇫🇷",
    currency: "EUR",
    livingCostPerMonth: 850, // EUR/month (Paris: ~1100€, Province: ~750€)
    visaFee: 99, // EUR (frais de dossier de visa long séjour)
    campusFranceFee: 250, // EUR (frais de dossier Campus France Tunisie en Dinars ~750 TND)
    insuranceAnnual: 0, // Gratuit : Sécurité Sociale étudiante française (affiliation gratuite sur etudiant-etranger.ameli.fr)
    flightRoundTrip: 260, // EUR (Vol direct Tunis-Paris / Lyon / Marseille / Nice)
    sourceId: "s_cf_tn",
    visaType: "Visa Long Séjour valant Titre de Séjour (VLS-TS mention étudiant)",
    appointmentCenter: "TLScontact Tunis (Les Berges du Lac)",
    steps: [
      "Créer un compte sur la plateforme Études en France (Campus France Tunisie).",
      "Remplir le panier de formations (jusqu'à 7 voeux) et soumettre le dossier.",
      "Payer les frais de dossier Campus France Tunisie (banque BIAT ou UBCI) et passer l'entretien pédagogique à Tunis, Sousse ou Sfax.",
      "Recevoir les réponses des universités et confirmer son choix définitif d'acceptation.",
      "Finaliser la procédure pré-consulaire Campus France pour obtenir l'attestation d'acceptation définitive.",
      "Prendre rendez-vous chez TLScontact Tunis pour déposer la demande de visa VLS-TS.",
      "À l'arrivée en France : valider le VLS-TS en ligne (taxe OFII ~50 €) et s'affilier à la Sécurité Sociale (ameli.fr)."
    ],
    financialProof: "Justificatif de ressources minimales de 615 € / mois (environ 7 380 € pour 1 an), sous forme d'attestation de blocage bancaire en devises (allocation pour études BCT), ou d'attestation de prise en charge financière par un garant légal avec fiches de paie et avis d'imposition.",
    workRights: "Autorisé à travailler jusqu'à 964 heures par an (environ 60% de la durée annuelle légale du travail, soit ~20h/semaine).",
    scholarships: "Bourses France Excellence Eiffel (Master & Doctorat), bourses du gouvernement français (BGF), bourses de mobilité de l'Institut Français de Tunisie (IFT), aides au logement CAF (APL) accessibles à tous les étudiants internationaux.",
    teachingLanguage: "Français (niveau B2 généralement exigé) et sélection croissante de Masters 100% en anglais (IELTS 6.5+).",
    specialDocs: [
      "Dossier Campus France validé avec Accord Préalable d'Inscription (API)",
      "Attestation de compte bloqué (7 380 € min.) ou prise en charge par garant (3x le SMIC)",
      "Justificatif d'hébergement pour les 3 premiers mois (attestation CROUS, bail ou attestation d'hébergement sur l'honneur)",
      "Validation du test de français (TCF-SO tout public / DELF B2 / DALF C1)"
    ]
  },

  DE: {
    code: "DE",
    name: "Allemagne",
    flag: "🇩🇪",
    currency: "EUR",
    livingCostPerMonth: 950, // EUR/month (loyer, nourriture, loisirs)
    visaFee: 75, // EUR (frais de visa national)
    campusFranceFee: 75, // EUR (frais uni-assist par 1ère candidature)
    insuranceAnnual: 1200, // EUR (~120€/mois pour l'assurance publique étudiante TK / AOK)
    flightRoundTrip: 300, // EUR (Vol Tunis - Francfort / Munich / Berlin)
    sourceId: "s_de",
    visaType: "Visa national d'études (Visum zu Studienzwecken - Type D)",
    appointmentCenter: "Visametric Tunis / Ambassade d'Allemagne à Tunis",
    steps: [
      "Vérifier la reconnaissance du diplôme tunisien (Baccalauréat / Licence) sur la base de données Anabin.",
      "Candidater via le portail uni-assist ou directement auprès de l'université allemande.",
      "Obtenir la lettre d'admission (Zulassungsbescheid) ou d'invitation au test d'entrée (Aufnahmetest Studienkolleg).",
      "Ouvrir un compte bloqué (Sperrkonto) auprès d'un fournisseur agréé (Coracle, Fintiba ou Expatrio) et y transférer le montant requis.",
      "Souscrire une assurance maladie reconnue (ex: TK, Barmer ou assurance voyage d'attente).",
      "Prendre rendez-vous et déposer la demande de visa à l'Ambassade d'Allemagne à Tunis ou chez Visametric.",
      "À l'arrivée : déclarer son domicile (Anmeldung) à la mairie (Bürgeramt) et demander son titre de séjour (Aufenthaltstitel)."
    ],
    financialProof: "Compte bloqué officiel (Sperrkonto) approvisionné d'au moins 11 904 € par an (~992 €/mois déblocables chaque mois) OU prise en charge officielle (Verpflichtungserklärung) par un résident en Allemagne.",
    workRights: "Autorisé à travailler jusqu'à 140 jours complets ou 280 demi-jours par an (hors emplois d'assistant universitaire qui sont sans limite de temps).",
    scholarships: "Bourses du DAAD (Office allemand d'échanges universitaires), Deutschlandstipendium (300 €/mois), bourses des fondations politiques (Heinrich Böll, Konrad Adenauer, DAAD EPOS).",
    teachingLanguage: "Allemand (TestDaF 4x4 ou DSH-2 / C1 pour les cursus germanophones) ou Anglais (IELTS 6.5+ pour les très nombreux Masters internationaux).",
    specialDocs: [
      "Attestation d'ouverture et de blocage des fonds (Sperrkonto de 11 904 €)",
      "Lettre d'admission (Zulassungsbescheid) délivrée par l'université",
      "Certificat de langue officielle (TestDaF, Goethe-Zertifikat C1 ou IELTS/TOEFL)",
      "Attestation d'assurance maladie allemande valide dès l'entrée sur le territoire"
    ]
  },

  IT: {
    code: "IT",
    name: "Italie",
    flag: "🇮🇹",
    currency: "EUR",
    livingCostPerMonth: 800, // EUR/month (Turin/Bologne ~750-850€, Milan ~1000€)
    visaFee: 50, // EUR (frais de visa d'études)
    campusFranceFee: 0,
    insuranceAnnual: 150, // EUR (Inscription au Servizio Sanitario Nazionale - SSN italien pour étudiants)
    flightRoundTrip: 240, // EUR (Vol direct Tunis-Rome / Tunis-Milan / Tunis-Bologne)
    sourceId: "s_it",
    visaType: "Visa national de long séjour pour études (Type D - Studio)",
    appointmentCenter: "TLScontact Tunis / Ambassade d'Italie en Tunisie",
    steps: [
      "Postuler auprès de l'université italienne pour obtenir la pré-admission académique.",
      "Créer un compte sur le portail officiel Universitaly et soumettre la demande de pré-inscription pour la formation choisie.",
      "Faire établir la Déclaration de Valeur (Dichiarazione di Valore - DoV) auprès de l'Institut Culturel Italien / Ambassade d'Italie à Tunis, ou attestation de comparabilité CIMEA.",
      "Validation de la pré-inscription sur Universitaly par l'université et transmission automatique au consulat italien.",
      "Prendre rendez-vous chez TLScontact Tunis pour le dépôt du dossier de visa étudiant Type D.",
      "Dans les 8 jours ouvrables suivant l'arrivée en Italie : déposer la demande de Permesso di Soggiorno au bureau de poste (Poste Italiane)."
    ],
    financialProof: "Justificatif de ressources financières d'au moins 468 € / mois (environ 6 000 € pour l'année universitaire) : relevés bancaires personnels ou des parents en Tunisie, attestation de bourse ou prise en charge bancaire légalisée.",
    workRights: "Autorisé à travailler jusqu'à 20 heures par semaine pendant les cours, soit un total maximal de 1 040 heures par an.",
    scholarships: "Bourses régionales au mérite et sur critères sociaux DSU (Diritto allo Studio Universitario) : couvrent les frais de scolarité, offrent un logement gratuit en résidence universitaire et une aide financière allant jusqu'à 7 000 €/an !",
    teachingLanguage: "Italien (niveau B2) ou Anglais (nombreux cursus d'ingénierie, économie et design 100% en anglais avec IELTS 6.0/6.5).",
    specialDocs: [
      "Validation du formulaire de pré-inscription officiel Universitaly (Riepilogo)",
      "Dichiarazione di Valore (DoV) du Bac et des diplômes ou attestation CIMEA",
      "Justificatif d'hébergement en Italie (contrat de location ou réservation d'hôtel)",
      "Preuve de moyens financiers (minimum 6 000 €)"
    ]
  },

  CA: {
    code: "CA",
    name: "Canada",
    flag: "🇨🇦",
    currency: "CAD",
    livingCostPerMonth: 1200, // CAD/month (~850€)
    visaFee: 150, // CAD (frais de permis d'études IRCC) + 85 CAD de biométrie
    campusFranceFee: 128, // CAD (~90€ CAQ pour le Québec)
    insuranceAnnual: 900, // CAD (Assurance médicale obligatoire des universités canadiennes)
    flightRoundTrip: 850, // EUR / ~1200 CAD (Vol Tunis-Montréal avec escale ou direct Tunisair)
    sourceId: "s_ca",
    visaType: "Permis d'études fédéral IRCC + Certificat d'acceptation du Québec (CAQ si Québec)",
    appointmentCenter: "Centre de réception des visas canadiens (CRDV / VFS Global Tunis - Les Berges du Lac)",
    steps: [
      "Obtenir une lettre d'acceptation officielle (lettre d'offre inconditionnelle) d'un Établissement d'Enseignement Désigné (EED / DLI).",
      "Si les études se déroulent au Québec : faire la demande de CAQ (Certificat d'Acceptation du Québec) pour études en ligne.",
      "Réunir les preuves financières solides (frais de scolarité de la 1ère année + au minimum 23 448 $ CAD de frais de subsistance).",
      "Créer un compte sur le portail IRCC et soumettre la demande de permis d'études en ligne.",
      "Prendre rendez-vous au centre VFS Global Tunis pour fournir les empreintes digitales et la photo biométrique.",
      "Passer la visite médicale préalable si demandée par un médecin désigné par IRCC à Tunis.",
      "Recevoir la lettre d'introduction pour le point d'entrée et faire émettre le permis d'études officiel à l'aéroport d'arrivée au Canada."
    ],
    financialProof: "Prouver la capacité de payer : Frais de scolarité de la 1ère année + Frais de subsistance d'au moins 23 448 $ CAD pour 1 an (environ 53 000 TND, montant indexé chaque 1er septembre ; le Québec a ses propres exigences) + Frais de transport aller-retour. Preuves : comptes bancaires avec historique de 4 mois, fiches de paie des garants, titres de propriété, attestation de virement BCT.",
    workRights: "Autorisé à travailler jusqu'à 24 heures par semaine hors campus pendant les sessions régulières, et à temps plein (40h/semaine) pendant les vacances scolaires.",
    scholarships: "Bourses d'exemption des droits de scolarité majorés (notamment au Québec pour les étudiants francophones dans des domaines prioritaires comme l'informatique et le génie), bourses de recherche et d'excellence des universités.",
    teachingLanguage: "Français (Université de Montréal, Université Laval, HEC Montréal...) ou Anglais (McGill, Concordia, UBC, University of Toronto).",
    specialDocs: [
      "Lettre d'acceptation officielle de l'université canadienne avec numéro EED / DLI",
      "Certificat d'acceptation du Québec (CAQ) approuvé (si province de Québec)",
      "Lettre d'attestation provinciale (PAL) si requise par les nouvelles règles IRCC",
      "Preuves de solvabilité financière rigoureuses (relevés bancaires de 4 mois, déclarations fiscales)",
      "Reçu de paiement des frais biométriques et convocation VFS Global Tunis"
    ]
  },

  BE: {
    code: "BE",
    name: "Belgique",
    flag: "🇧🇪",
    currency: "EUR",
    livingCostPerMonth: 850,
    visaFee: 200, // EUR (frais administratifs spécifiques fédéraux belges + frais de visa)
    campusFranceFee: 200, // EUR (procédure d'équivalence CESS de la Fédération Wallonie-Bruxelles)
    insuranceAnnual: 120, // EUR (Mutualité belge)
    flightRoundTrip: 280, // EUR (Vol direct Tunis-Bruxelles)
    sourceId: "s_be",
    visaType: "Visa d'études long séjour (Visa étudiant Type D)",
    appointmentCenter: "TLScontact Tunis (Consulat de Belgique)",
    steps: [
      "Pour les bacheliers : Introduire la demande d'équivalence du Baccalauréat tunisien auprès du Service des Équivalences à Bruxelles (avant le 15 juillet).",
      "Candidater auprès d'une université belge (ex: ULB, UCLouvain, ULiège) ou haute école.",
      "Obtenir l'attestation d'inscription ou d'admission aux études supérieures.",
      "Payer la redevance administrative fédérale belge pour les étudiants étrangers.",
      "Préparer la prise en charge financière (Annexe 32 légalisée par le garant ou compte bloqué de l'université).",
      "Déposer la demande de visa étudiant Type D chez TLScontact Tunis.",
      "À l'arrivée : s'inscrire à l'administration communale de sa résidence pour recevoir la carte de séjour (titre de séjour A)."
    ],
    financialProof: "Minimum officiel 2026-2027 : 1 062 € / mois (≈ 12 744 € pour 12 mois, indexé chaque année ; certaines universités demandent plus, ex. 1 100 €/mois à KU Leuven et UGent). Preuves acceptées : compte bloqué, bourse, ou engagement de prise en charge (Annexe 32) d\'un garant justifiant d\'un revenu net mensuel d\'au moins 3 235,88 €.",
    workRights: "Autorisé à travailler jusqu'à 20 heures par semaine pendant les périodes de cours, et sans limitation durant les vacances scolaires.",
    scholarships: "Bourses ARES (Académie de Recherche et d'Enseignement Supérieur) pour les Masters de spécialisation, bourses de recherche et réductions de frais des universités partenaires.",
    teachingLanguage: "Français (en Fédération Wallonie-Bruxelles) et Anglais pour plusieurs Masters spécialisés.",
    specialDocs: [
      "Preuve d'équivalence du diplôme ou preuve de dépôt du dossier d'équivalence",
      "Attestation d'inscription officielle d'une université belge reconnue",
      "Engagement de prise en charge (Annexe 32) légalisé ou compte bloqué universitaire",
      "Preuve de paiement de la redevance administrative fédérale belge"
    ]
  },

  // ── Nouveaux pays (montants non confirmés marqués needsVerification / estimated) ──
  NL: {
      "code": "NL",
      "name": "Pays-Bas",
      "flag": "🇳🇱",
      "currency": "EUR",
      "livingCostPerMonth": 1100,
      "visaFee": 254,
      "campusFranceFee": 0,
      "insuranceAnnual": 600,
      "flightRoundTrip": 300,
      "sourceId": "s_nl",
      "visaType": "Permis de séjour d'études (MVV + VVR) via l'établissement",
      "appointmentCenter": "Ambassade des Pays-Bas à Tunis",
      "steps": [
          "Admission dans un établissement reconnu (sponsor IND)",
          "L'établissement dépose la demande MVV/permis pour vous",
          "Prouver les ressources et payer les frais IND (254 €)",
          "Retirer le MVV puis le permis d'études à l'arrivée"
      ],
      "financialProof": "1 130,77 € / mois en 2026 selon la norme IND, hors frais de scolarité (≈ 13 569 € sur 12 mois). Certaines universités affichent un peu plus (1 145 à 1 180 €/mois) : suivez le montant de votre établissement.",
      "workRights": "Règles de l'IND à confirmer sur ind.nl.",
      "scholarships": "Bourses propres aux universités néerlandaises (à vérifier).",
      "teachingLanguage": "Anglais (IELTS/TOEFL) ou néerlandais.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": false,
      "needsVerification": true
  },
  GB: {
      "code": "GB",
      "name": "Royaume-Uni",
      "flag": "🇬🇧",
      "currency": "GBP",
      "livingCostPerMonth": 1300,
      "visaFee": 600,
      "campusFranceFee": 0,
      "insuranceAnnual": 900,
      "flightRoundTrip": 300,
      "sourceId": "s_gb",
      "visaType": "Student visa (Skilled/Student route)",
      "appointmentCenter": "Centre de dépôt des visas britanniques (à confirmer pour la Tunisie)",
      "steps": [
          "Obtenir une offre et le CAS de l'université",
          "Réunir les preuves de fonds (28 jours)",
          "Demande en ligne, biométrie, surcharge de santé (IHS)",
          "Retirer la vignette / eVisa à l'arrivée"
      ],
      "financialProof": "Environ 1 529 £ / mois à Londres et 1 171 £ / mois ailleurs (9 mois maximum), détenus 28 jours consécutifs — source secondaire, à confirmer sur gov.uk.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses Chevening, Commonwealth, bourses des universités.",
      "teachingLanguage": "Anglais (IELTS/ SELT selon cours).",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  ES: {
      "code": "ES",
      "name": "Espagne",
      "flag": "🇪🇸",
      "currency": "EUR",
      "livingCostPerMonth": 850,
      "visaFee": 90,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 280,
      "sourceId": "s_es",
      "visaType": "Visa national d'études",
      "appointmentCenter": "Consulat d'Espagne à Tunis",
      "steps": [
          "Admission (préinscription, homologation du diplôme)",
          "Assurance santé sans franchise",
          "Preuve de moyens financiers",
          "Dépôt du visa au consulat puis TIE sur place"
      ],
      "financialProof": "Montant lié à l'indicateur IPREM (mensuel) — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses MAEC-AECID, bourses des universités.",
      "teachingLanguage": "Espagnol (DELE B2 courant) et programmes en anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  CH: {
      "code": "CH",
      "name": "Suisse",
      "flag": "🇨🇭",
      "currency": "CHF",
      "livingCostPerMonth": 1700,
      "visaFee": 90,
      "campusFranceFee": 0,
      "insuranceAnnual": 1500,
      "flightRoundTrip": 350,
      "sourceId": "s_ch",
      "visaType": "Visa national D pour études",
      "appointmentCenter": "Ambassade de Suisse à Tunis",
      "steps": [
          "Admission et reconnaissance du diplôme (swissuniversities)",
          "Preuve de ressources et logement",
          "Demande de visa D via l'ambassade",
          "Permis de séjour cantonal à l'arrivée"
      ],
      "financialProof": "Environ 21 000 CHF / an selon les pratiques cantonales — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Swiss Government Excellence Scholarships et bourses des hautes écoles.",
      "teachingLanguage": "Français, allemand, italien ou anglais selon la région.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  TR: {
      "code": "TR",
      "name": "Turquie",
      "flag": "🇹🇷",
      "currency": "EUR",
      "livingCostPerMonth": 500,
      "visaFee": 60,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 200,
      "sourceId": "s_tr",
      "visaType": "Visa / permis de séjour étudiant",
      "appointmentCenter": "Ambassade de Turquie à Tunis",
      "steps": [
          "Candidature (parfois YÖS ou diplôme équivalent)",
          "Lettre d'acceptation",
          "Visa étudiant ou e-Visa selon situation",
          "Permis de séjour étudiant sur place"
      ],
      "financialProof": "Montant variable selon l'université — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Türkiye Bursları (bourse du gouvernement turc).",
      "teachingLanguage": "Turc (TÖMER) ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  RO: {
      "code": "RO",
      "name": "Roumanie",
      "flag": "🇷🇴",
      "currency": "EUR",
      "livingCostPerMonth": 450,
      "visaFee": 120,
      "campusFranceFee": 0,
      "insuranceAnnual": 150,
      "flightRoundTrip": 250,
      "sourceId": "s_ro",
      "visaType": "Visa long séjour études (D/DS)",
      "appointmentCenter": "Ambassade de Roumanie à Tunis",
      "steps": [
          "Admission et lettre d'acceptation du ministère",
          "Année préparatoire de langue si nécessaire",
          "Demande de visa à l'ambassade",
          "Permis de séjour à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses du gouvernement roumain.",
      "teachingLanguage": "Roumain (année préparatoire), français ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  PL: {
      "code": "PL",
      "name": "Pologne",
      "flag": "🇵🇱",
      "currency": "EUR",
      "livingCostPerMonth": 600,
      "visaFee": 80,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 220,
      "sourceId": "s_pl",
      "visaType": "Visa national D (études)",
      "appointmentCenter": "Consulat de Pologne à Tunis (à confirmer)",
      "steps": [
          "Admission de l'université",
          "Reconnaissance du diplôme si requise",
          "Demande de visa D",
          "Titre de séjour temporaire sur place"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Programmes NAWA, bourses des universités.",
      "teachingLanguage": "Polonais ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  PT: {
      "code": "PT",
      "name": "Portugal",
      "flag": "🇵🇹",
      "currency": "EUR",
      "livingCostPerMonth": 750,
      "visaFee": 90,
      "campusFranceFee": 0,
      "insuranceAnnual": 150,
      "flightRoundTrip": 250,
      "sourceId": "s_pt",
      "visaType": "Visa d'études (D4)",
      "appointmentCenter": "Ambassade du Portugal à Tunis",
      "steps": [
          "Candidature (DGES / université)",
          "Preuve de ressources et logement",
          "Demande de visa D4",
          "Autorisation de résidence (AIMA) à l'arrivée"
      ],
      "financialProof": "Montant lié au salaire minimum portugais — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses des universités et programmes bilatéraux (à vérifier).",
      "teachingLanguage": "Portugais ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  HU: {
      "code": "HU",
      "name": "Hongrie",
      "flag": "🇭🇺",
      "currency": "EUR",
      "livingCostPerMonth": 550,
      "visaFee": 110,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 250,
      "sourceId": "s_hu",
      "visaType": "Visa D études",
      "appointmentCenter": "Ambassade de Hongrie à Tunis",
      "steps": [
          "Candidature ou programme de bourse",
          "Lettre d'admission",
          "Demande de visa D",
          "Permis de séjour pour études"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Stipendium Hungaricum (à vérifier pour la Tunisie).",
      "teachingLanguage": "Anglais (nombreux cursus) ou hongrois.",
      "specialDocs": [
          "Admission / lettre d'acceptation de l'établissement",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés (circuit du Belvédère)",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  IE: {
      "code": "IE",
      "name": "Irlande",
      "flag": "🇮🇪",
      "currency": "EUR",
      "livingCostPerMonth": 1100,
      "visaFee": 60,
      "campusFranceFee": 0,
      "insuranceAnnual": 200,
      "flightRoundTrip": 350,
      "sourceId": "s_ie",
      "visaType": "Student visa (Stamp 2)",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Government of Ireland International Education Scholarships (à vérifier).",
      "teachingLanguage": "Anglais (IELTS/TOEFL).",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  SE: {
      "code": "SE",
      "name": "Suède",
      "flag": "🇸🇪",
      "currency": "EUR",
      "livingCostPerMonth": 950,
      "visaFee": 100,
      "campusFranceFee": 0,
      "insuranceAnnual": 250,
      "flightRoundTrip": 350,
      "sourceId": "s_se",
      "visaType": "Permis de séjour pour études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Swedish Institute Scholarships (à vérifier).",
      "teachingLanguage": "Suédois ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  AT: {
      "code": "AT",
      "name": "Autriche",
      "flag": "🇦🇹",
      "currency": "EUR",
      "livingCostPerMonth": 900,
      "visaFee": 160,
      "campusFranceFee": 0,
      "insuranceAnnual": 200,
      "flightRoundTrip": 300,
      "sourceId": "s_at",
      "visaType": "Visa D / permis d'études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses OeAD (à vérifier).",
      "teachingLanguage": "Allemand ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  FI: {
      "code": "FI",
      "name": "Finlande",
      "flag": "🇫🇮",
      "currency": "EUR",
      "livingCostPerMonth": 900,
      "visaFee": 350,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 400,
      "sourceId": "s_fi",
      "visaType": "Permis de séjour pour études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses des universités (à vérifier).",
      "teachingLanguage": "Anglais ou finnois.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  DK: {
      "code": "DK",
      "name": "Danemark",
      "flag": "🇩🇰",
      "currency": "EUR",
      "livingCostPerMonth": 1000,
      "visaFee": 200,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 350,
      "sourceId": "s_dk",
      "visaType": "Permis de séjour pour études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses des universités (à vérifier).",
      "teachingLanguage": "Anglais ou danois.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  LU: {
      "code": "LU",
      "name": "Luxembourg",
      "flag": "🇱🇺",
      "currency": "EUR",
      "livingCostPerMonth": 1300,
      "visaFee": 80,
      "campusFranceFee": 0,
      "insuranceAnnual": 200,
      "flightRoundTrip": 300,
      "sourceId": "s_lu",
      "visaType": "Autorisation de séjour pour études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses de l'Université du Luxembourg (à vérifier).",
      "teachingLanguage": "Français, allemand, anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  NO: {
      "code": "NO",
      "name": "Norvège",
      "flag": "🇳🇴",
      "currency": "EUR",
      "livingCostPerMonth": 1100,
      "visaFee": 70,
      "campusFranceFee": 0,
      "insuranceAnnual": 250,
      "flightRoundTrip": 400,
      "sourceId": "s_no",
      "visaType": "Permis de séjour pour études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses des universités (à vérifier).",
      "teachingLanguage": "Anglais ou norvégien.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  CN: {
      "code": "CN",
      "name": "Chine",
      "flag": "🇨🇳",
      "currency": "EUR",
      "livingCostPerMonth": 500,
      "visaFee": 40,
      "campusFranceFee": 0,
      "insuranceAnnual": 150,
      "flightRoundTrip": 700,
      "sourceId": "s_cn",
      "visaType": "Visa X1/X2 études",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Chinese Government Scholarship (CSC).",
      "teachingLanguage": "Chinois (HSK) ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  JP: {
      "code": "JP",
      "name": "Japon",
      "flag": "🇯🇵",
      "currency": "EUR",
      "livingCostPerMonth": 800,
      "visaFee": 25,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 900,
      "sourceId": "s_jp",
      "visaType": "Visa étudiant (COE)",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses MEXT.",
      "teachingLanguage": "Japonais (JLPT) ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  KR: {
      "code": "KR",
      "name": "Corée du Sud",
      "flag": "🇰🇷",
      "currency": "EUR",
      "livingCostPerMonth": 700,
      "visaFee": 50,
      "campusFranceFee": 0,
      "insuranceAnnual": 250,
      "flightRoundTrip": 900,
      "sourceId": "s_kr",
      "visaType": "Visa D-2",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Global Korea Scholarship (GKS).",
      "teachingLanguage": "Coréen (TOPIK) ou anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  AE: {
      "code": "AE",
      "name": "Émirats arabes unis",
      "flag": "🇦🇪",
      "currency": "EUR",
      "livingCostPerMonth": 900,
      "visaFee": 100,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 450,
      "sourceId": "s_ae",
      "visaType": "Visa étudiant",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses des universités (à vérifier).",
      "teachingLanguage": "Anglais (arabe selon cursus).",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  QA: {
      "code": "QA",
      "name": "Qatar",
      "flag": "🇶🇦",
      "currency": "EUR",
      "livingCostPerMonth": 1000,
      "visaFee": 60,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 450,
      "sourceId": "s_qa",
      "visaType": "Visa / permis de résidence étudiant",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses Qatar Foundation / universités (à vérifier).",
      "teachingLanguage": "Anglais (arabe selon cursus).",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  MY: {
      "code": "MY",
      "name": "Malaisie",
      "flag": "🇲🇾",
      "currency": "EUR",
      "livingCostPerMonth": 450,
      "visaFee": 50,
      "campusFranceFee": 0,
      "insuranceAnnual": 200,
      "flightRoundTrip": 800,
      "sourceId": "s_my",
      "visaType": "Student pass (EMGS)",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Bourses internationales malaisiennes (à vérifier).",
      "teachingLanguage": "Anglais.",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  US: {
      "code": "US",
      "name": "États-Unis",
      "flag": "🇺🇸",
      "currency": "EUR",
      "livingCostPerMonth": 1500,
      "visaFee": 170,
      "campusFranceFee": 0,
      "insuranceAnnual": 1200,
      "flightRoundTrip": 900,
      "sourceId": "s_us",
      "visaType": "Visa F-1 (I-20 + SEVIS)",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Fulbright et bourses des universités.",
      "teachingLanguage": "Anglais (TOEFL/IELTS, SAT/GRE selon cursus).",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  },
  AU: {
      "code": "AU",
      "name": "Australie",
      "flag": "🇦🇺",
      "currency": "EUR",
      "livingCostPerMonth": 1200,
      "visaFee": 350,
      "campusFranceFee": 0,
      "insuranceAnnual": 500,
      "flightRoundTrip": 1500,
      "sourceId": "s_au",
      "visaType": "Student visa (subclass 500)",
      "appointmentCenter": "Ambassade ou consulat compétent pour la Tunisie (à confirmer)",
      "steps": [
          "Obtenir une admission dans un établissement reconnu",
          "Réunir les preuves de ressources et l'assurance santé",
          "Déposer la demande de visa / permis selon la procédure officielle",
          "Titre de séjour et inscription administrative à l'arrivée"
      ],
      "financialProof": "Montant à confirmer — À confirmer sur la source officielle avant toute démarche.",
      "workRights": "À confirmer sur la source officielle avant toute démarche.",
      "scholarships": "Australia Awards (à vérifier).",
      "teachingLanguage": "Anglais (IELTS/PTE).",
      "specialDocs": [
          "Admission / lettre d'acceptation",
          "Passeport valide",
          "Diplômes et relevés traduits et légalisés",
          "Preuve de ressources financières",
          "Assurance santé"
      ],
      "estimated": true,
      "needsVerification": true
  }
};


// --- File: js/data/universities.js ---
/**
 * StudyWay Tunisia - Universities & Higher Education Institutions
 */
const UNIVERSITIES = [
  {
    id: "sorb",
    name: "Sorbonne Université",
    city: "Paris",
    country: "FR",
    ranking: "Top 50 mondial (Shanghai)",
    sourceId: "s_cf_tn",
    website: "https://www.sorbonne-universite.fr",
    description: "Grande université publique pluridisciplinaire au cœur de Paris, réputée pour ses facultés d'excellence en sciences fondamentales, ingénierie, mathématiques et médecine.",
    advantages: ["Prestige international", "Laboratoires de recherche CNRS", "Réseau d'anciens très actif", "Vie culturelle parisienne"],
    tags: ["Recherche", "Sciences", "Public", "Paris"]
  },
  {
    id: "uga",
    name: "Université Grenoble Alpes",
    city: "Grenoble",
    country: "FR",
    ranking: "Top 100 mondial",
    sourceId: "s_cf_tn",
    website: "https://www.univ-grenoble-alpes.fr",
    description: "L'un des plus grands pôles d'enseignement supérieur et de recherche scientifique d'Europe, au pied des Alpes, surnommé la 'Silicon Valley française' pour l'informatique, les nanotechnologies et la microélectronique.",
    advantages: ["Coût de la vie modéré", "Écosystème technologique exceptionnel", "Cadre alpin exceptionnel", "Campus vert intégré"],
    tags: ["Informatique", "High-Tech", "Public", "Province"]
  },
  {
    id: "saclay",
    name: "Université Paris-Saclay",
    city: "Paris-Saclay",
    country: "FR",
    ranking: "1ère mondiale en Mathématiques (Shanghai)",
    sourceId: "s_cf_tn",
    website: "https://www.universite-paris-saclay.fr",
    description: "Haut lieu de la recherche scientifique mondiale, regroupant plusieurs grandes écoles prestigieuses (CentraleSupélec, ENS Paris-Saclay) et des laboratoires de pointe en intelligence artificielle et physique quantique.",
    advantages: ["Top mondial en Maths & IA", "Clusters industriels majeurs", "Bourses de master Paris-Saclay", "Infrastructures ultramodernes"],
    tags: ["Mathématiques", "IA", "Recherche d'élite", "Public"]
  },
  {
    id: "insa",
    name: "INSA Lyon",
    city: "Lyon",
    country: "FR",
    ranking: "1ère école d'ingénieurs post-bac de France",
    sourceId: "s_cf_tn",
    website: "https://www.insa-lyon.fr",
    description: "Grande école d'ingénieurs publique formant des ingénieurs humanistes et innovants. Très prisée par les élèves des lycées pilotes tunisiens et les étudiants en classes préparatoires.",
    advantages: ["Diplôme d'ingénieur CTI très coté", "Résidences étudiantes sur le campus", "Plus de 130 clubs associatifs", "Insertion professionnelle record"],
    tags: ["Ingénierie", "Grande École", "CTI", "Lyon"]
  },
  {
    id: "ubx",
    name: "Université de Bordeaux",
    city: "Bordeaux",
    country: "FR",
    ranking: "Excellence Initiative (IdEx)",
    sourceId: "s_cf_tn",
    website: "https://www.u-bordeaux.fr",
    description: "Université pluridisciplinaire dynamique du Sud-Ouest de la France, très attractive pour les étudiants internationaux dans les domaines de l'informatique, la biologie, le droit et l'économie.",
    advantages: ["Qualité de vie réputée", "Campus moderne relié au tram", "Pôle aéronautique et laser", "Nombreux partenariats internationaux"],
    tags: ["Sciences", "Gestion", "Bordeaux", "Public"]
  },
  {
    id: "tum",
    name: "Technische Universität München (TUM)",
    city: "Munich",
    country: "DE",
    ranking: "1ère université d'Allemagne (QS & THE)",
    sourceId: "s_de",
    website: "https://www.tum.de",
    description: "L'université d'excellence allemande de référence mondiale dans les domaines du génie électrique, de l'informatique, de l'intelligence artificielle et des biotechnologies. Forte culture d'entrepreneuriat.",
    advantages: ["Frais de scolarité modérés", "Partenariats avec BMW, Siemens, SAP", "Opportunités de carrières exceptionnelles", "Hub d'innovation européen"],
    tags: ["Excellence", "Tech & IA", "Allemagne", "TU9"]
  },
  {
    id: "rwth",
    name: "RWTH Aachen University",
    city: "Aix-la-Chapelle",
    country: "DE",
    ranking: "Top université technique européenne",
    sourceId: "s_de",
    website: "https://www.rwth-aachen.de",
    description: "La plus grande université technique d'Allemagne et l'un des centres de formation d'ingénieurs les plus respectés au monde, notamment en génie mécanique, informatique et génie civil.",
    advantages: ["Frais de scolarité minimes (frais semestriels ~300€)", "Position au carrefour de l'Allemagne, Belgique et Pays-Bas", "Réseau industriel massif", "Excellents salaires de sortie"],
    tags: ["Génie Mécanique", "Informatique", "TU9", "Allemagne"]
  },
  {
    id: "mann",
    name: "Universität Mannheim",
    city: "Mannheim",
    country: "DE",
    ranking: "1ère en Allemagne en Économie & Business",
    sourceId: "s_de",
    website: "https://www.uni-mannheim.de",
    description: "Surnommée la 'Harvard allemande' pour la gestion, l'économie et les sciences sociales. Située dans un somptueux château baroque, sa Business School est triplement accréditée (AACSB, AMBA, EQUIS).",
    advantages: ["Masters anglophones renommés", "Forte employabilité en finance et conseil", "Campus baroque exceptionnel", "Nombreux semestres d'échanges"],
    tags: ["Business", "Finance", "Management", "Allemagne"]
  },
  {
    id: "tub",
    name: "Technische Universität Berlin (TU Berlin)",
    city: "Berlin",
    country: "DE",
    ranking: "Membre du réseau d'excellence TU9",
    sourceId: "s_de",
    website: "https://www.tu.berlin",
    description: "Située dans la vibrante capitale allemande, la TU Berlin est réputée pour ses cursus d'avant-garde en sciences informatiques, énergie durable, génie des procédés et architecture.",
    advantages: ["Capitale européenne des startups", "Vie étudiante cosmopolite et abordable", "Frais de scolarité étatiques quasi nuls", "Programmes de recherche internationaux"],
    tags: ["Berlin", "Ingénierie", "Tech", "TU9"]
  },
  {
    id: "poli",
    name: "Politecnico di Milano",
    city: "Milan",
    country: "IT",
    ranking: "Top 20 mondial en Ingénierie & Design (QS)",
    sourceId: "s_it",
    website: "https://www.polimi.it",
    description: "La plus prestigieuse université technique d'Italie. Située dans la capitale économique et industrielle italienne, elle offre de très nombreux cursus de Master entièrement dispensés en anglais.",
    advantages: ["Nombreux Masters 100% en anglais", "Capitale industrielle et de la mode", "Bourses régionales DSU très avantageuses", "Taux de placement post-diplôme exceptionnel"],
    tags: ["Ingénierie", "Design", "Milan", "Anglais"]
  },
  {
    id: "bo",
    name: "Università di Bologna",
    city: "Bologne",
    country: "IT",
    ranking: "La plus ancienne université du monde occidental (fondée en 1088)",
    sourceId: "s_it",
    website: "https://www.unibo.it",
    description: "Université historique majeure en Italie, alliant tradition pluriséculaire et recherche moderne dans un cadre de vie étudiant chaleureux et international.",
    advantages: ["Bologne ville étudiante par excellence", "Bourses ER.GO (exonération + allocation logement)", "Très vaste offre de cursus en anglais", "Coût de la vie raisonnable"],
    tags: ["Histoire", "Économie", "Sciences", "Italie"]
  },
  {
    id: "polito",
    name: "Politecnico di Torino",
    city: "Turin",
    country: "IT",
    ranking: "Excellence italienne en Génie & Automobile",
    sourceId: "s_it",
    website: "https://www.polito.it",
    description: "Centre polytechnique d'élite en Italie du Nord, réputé pour ses liens directs avec l'industrie automobile (Ferrari, Stellantis) et aérospatiale, avec de nombreux étudiants tunisiens chaque année.",
    advantages: ["Nombreux Tunisiens diplômés", "Frais bas avec bourse EDISU Piemonte", "Partenariats industriels majeurs", "Coût de vie inférieur à Milan"],
    tags: ["Automobile", "Ingénierie", "Turin", "Italie"]
  },
  {
    id: "udem",
    name: "Université de Montréal (UdeM)",
    city: "Montréal",
    country: "CA",
    ranking: "Top 100 mondial / 1ère francophone",
    sourceId: "s_ca",
    website: "https://www.umontreal.ca",
    description: "Plus grande université francophone de recherche en Amérique du Nord, abritant le célèbre institut MILA dirigé par Yoshua Bengio, le cœur battant de la recherche mondiale en intelligence artificielle.",
    advantages: ["Capitale mondiale de l'IA (MILA)", "Études en français au Canada", "Montréal élue meilleure ville étudiante d'Amérique", "Permis de travail post-diplôme (PTPD)"],
    tags: ["IA", "MILA", "Montréal", "Francophone"]
  },
  {
    id: "lav",
    name: "Université Laval",
    city: "Québec",
    country: "CA",
    ranking: "Grande université de recherche canadienne",
    sourceId: "s_ca",
    website: "https://www.ulaval.ca",
    description: "Pionnière de l'enseignement supérieur francophone en Amérique du Nord, l'Université Laval offre un campus exceptionnel avec des programmes réputés en génie, informatique, santé et gestion.",
    advantages: ["Coût de la vie inférieur à Montréal et Toronto", "Ambiance sécuritaire et francophone", "Programmes d'exemption ciblés", "Accès à la résidence permanente facilitée"],
    tags: ["Québec", "Sciences & Génie", "Francophone", "Canada"]
  },
  {
    id: "ubc",
    name: "University of British Columbia (UBC)",
    city: "Vancouver",
    country: "CA",
    ranking: "Top 40 mondial (QS & THE)",
    sourceId: "s_ca",
    website: "https://www.ubc.ca",
    description: "L'une des universités les plus réputées du Canada et du monde, située dans un campus spectaculaire bordé par l'océan Pacifique à Vancouver. Excellence en science des données et technologies vertes.",
    advantages: ["Campus côtier sublime", "Reconnaissance internationale maximale", "Programmes de stage CO-OP rémunérés", "Ouverture sur le Pacifique et la côte Ouest US"],
    tags: ["Top Monde", "Anglophone", "Data Science", "Vancouver"]
  },
  {
    id: "mcgill",
    name: "McGill University",
    city: "Montréal",
    country: "CA",
    ranking: "Top 30 mondial (la 'Harvard canadienne')",
    sourceId: "s_ca",
    website: "https://www.mcgill.ca",
    description: "L'université la plus prestigieuse du Canada, fondée en 1821 au cœur de Montréal, formant des lauréats du prix Nobel, des chefs d'État et des leaders technologiques mondiaux.",
    advantages: ["Prestige mondial incomparable", "Enseignement 100% en anglais à Montréal", "Réseau mondial d'anciens diplômés", "Rigoureux mais extrêmement valorisé"],
    tags: ["Prestige", "Anglophone", "Excellence", "Montréal"]
  },
  {
    id: "ulb",
    name: "Université Libre de Bruxelles (ULB)",
    city: "Bruxelles",
    country: "BE",
    ranking: "Université européenne de recherche de pointe",
    sourceId: "s_be",
    website: "https://www.ulb.be",
    description: "Grande université francophone libre d'examen, située au cœur de la capitale européenne. Réputée pour son esprit critique, sa mixité internationale et ses pôles scientifiques d'excellence.",
    advantages: ["Capitale de l'Union Européenne", "Frais d'études modérés par rapport au Canada", "Enseignement de haute qualité en français", "Proximité de Paris, Amsterdam et Londres"],
    tags: ["Bruxelles", "Europe", "Sciences", "Belgique"]
  }
];


// --- File: js/data/programs.js ---
/**
 * StudyWay Tunisia - Academic Programs Catalog
 */
const PROGRAMS = [
  // FRANCE
  {
    id: 1,
    name: "Licence Informatique générale",
    universityId: "sorb",
    faculty: "Faculté des Sciences et Ingénierie (Campus Pierre et Marie Curie)",
    level: "Licence",
    field: "Informatique & IA",
    language: "fr",
    languageReq: "B2",
    durationYears: 3,
    feePerYear: 2770, // Droits différenciés nationaux Licence en France
    currency: "EUR",
    minAverage: 12.5, // Note indicative sur 20 au Baccalauréat tunisien (Maths / Sciences / Info)
    tests: ["TCF-TP / DELF B2 (min. score 400+)"],
    deadline: "2027-01-15",
    description: "Formation d'excellence en algorithmique, programmation avancée, systèmes et réseaux au cœur du quartier latin à Paris.",
    career: ["Développeur logiciel", "Ingénieur systèmes", "Poursuite en Master d'élite"]
  },
  {
    id: 2,
    name: "Master Informatique — Parcours Intelligence Artificielle & Données",
    universityId: "uga",
    faculty: "UFR IM²AG (Informatique, Mathématiques et Mathématiques Appliquées)",
    level: "Master",
    field: "Informatique & IA",
    language: "fr",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 3770, // Droits différenciés Master en France
    currency: "EUR",
    minAverage: 13.5, // Moyenne de Licence en Tunisie
    tests: ["TCF / DELF B2"],
    deadline: "2027-01-31",
    description: "Programme de réputation mondiale en apprentissage automatique, vision par ordinateur, traitement automatique du langage naturel (NLP) et fouille de données.",
    career: ["Data Scientist", "Ingénieur Machine Learning", "Chercheur en IA"]
  },
  {
    id: 3,
    name: "Master Mathématiques, Modélisation et IA",
    universityId: "saclay",
    faculty: "Faculté des Sciences d'Orsay — Département de Mathématiques",
    level: "Master",
    field: "Informatique & IA",
    language: "fr",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 3770,
    currency: "EUR",
    minAverage: 14.5,
    tests: ["TCF / DELF B2", "Dossier académique solide en Maths"],
    deadline: "2027-01-31",
    description: "Hébergé au sein de l'institut mathématique classé n°1 au monde, ce master forme l'élite des mathématiciens appliqués et des chercheurs en IA.",
    career: ["Quant analyst", "Chercheur IA", "Ingénieur algorithmes complexes"]
  },
  {
    id: 4,
    name: "Cycle Ingénieur en Informatique & Cybersécurité",
    universityId: "insa",
    faculty: "Département Informatique (Campus de la Doua)",
    level: "Cycle d'Ingénieur",
    field: "Ingénierie & Technologie",
    language: "fr",
    languageReq: "B2",
    durationYears: 3,
    feePerYear: 3770,
    currency: "EUR",
    minAverage: 14.0,
    tests: ["TCF / DELF B2", "Entretien de sélection", "Relevés de prépa ou Licence"],
    deadline: "2027-01-20",
    description: "Diplôme d'ingénieur habilité par la CTI (Commission des Titres d'Ingénieur). Très forte reconnaissance auprès des grandes entreprises européennes.",
    career: ["Ingénieur en Cybersécurité", "Architecte Cloud", "Lead Developer"]
  },
  {
    id: 5,
    name: "Master Management International & Stratégie",
    universityId: "uga",
    faculty: "IAE Grenoble — Graduate School of Management",
    level: "Master",
    field: "Gestion & Finance",
    language: "fr",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 3770,
    currency: "EUR",
    minAverage: 13.0,
    tests: ["TCF / DELF B2", "Score IAE Message recommandé"],
    deadline: "2027-02-28",
    description: "Formation de haut niveau en gestion de projets multinationaux, négociation commerciale et finance d'entreprise dispensée au sein d'une école universitaire de management accréditée.",
    career: ["Chef de projet international", "Consultant en stratégie", "Responsable export"]
  },

  // ALLEMAGNE
  {
    id: 6,
    name: "BSc Informatics (Informatique fondamentale)",
    universityId: "tum",
    faculty: "School of Computation, Information and Technology (CIT)",
    level: "Licence",
    field: "Informatique & IA",
    language: "de",
    languageReq: "C1",
    durationYears: 3,
    feePerYear: 600, // Contribution semestrielle d'État (~300€/semestre incluant le titre de transport)
    currency: "EUR",
    minAverage: 14.5,
    tests: ["TestDaF (min. 4x4) / DSH-2 / Goethe C1", "Test d'aptitude mathématique"],
    deadline: "2027-05-31",
    description: "L'un des bachelors d'informatique les plus prestigieux au monde, bénéficiant des laboratoires de recherche de pointe et d'un lien direct avec le pôle technologique de Munich.",
    career: ["Software Engineer", "Systems Architect", "Poursuite vers Master d'élite TUM"]
  },
  {
    id: 7,
    name: "MSc Computer Science (100% en anglais)",
    universityId: "rwth",
    faculty: "Faculty of Mathematics, Computer Science and Natural Sciences",
    level: "Master",
    field: "Informatique & IA",
    language: "en",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 650, // Frais de scolarité gratuits, seulement contribution de solidarité semestrielle
    currency: "EUR",
    minAverage: 14.0,
    tests: ["IELTS (6.5+) / TOEFL iBT (90+)", "GRE recommandé pour candidats hors UE"],
    deadline: "2027-03-31",
    description: "Master entièrement anglophone réputé pour ses spécialisations en intelligence artificielle distribuée, calcul haute performance et vision par ordinateur.",
    career: ["Ingénieur Big Data", "AI Engineer", "Chercheur en algorithmique"]
  },
  {
    id: 8,
    name: "BSc Mechanical Engineering (Génie Mécanique)",
    universityId: "rwth",
    faculty: "Faculty of Mechanical Engineering",
    level: "Licence",
    field: "Ingénierie & Technologie",
    language: "de",
    languageReq: "C1",
    durationYears: 3,
    feePerYear: 650,
    currency: "EUR",
    minAverage: 14.0,
    tests: ["TestDaF / DSH-2", "Studienkolleg T-Kurs selon diplôme du Bac"],
    deadline: "2027-04-15",
    description: "Le cursus de référence mondiale pour le génie automobile, la mécatronique, la robotique et les systèmes industriels automatisés.",
    career: ["Ingénieur automobile", "Concepteur mécatronique", "Ingénieur R&D"]
  },
  {
    id: 9,
    name: "Master in Management (MMM — 100% en anglais)",
    universityId: "mann",
    faculty: "Mannheim Business School",
    level: "Master",
    field: "Gestion & Finance",
    language: "en",
    languageReq: "C1",
    durationYears: 2,
    feePerYear: 3000, // Frais pour étudiants hors-UE dans le Land du Bade-Wurtemberg
    currency: "EUR",
    minAverage: 14.5,
    tests: ["IELTS (7.0+) / TOEFL (100+)", "GMAT (min. 600+) ou GRE équivalent"],
    deadline: "2027-03-15",
    description: "Considéré comme le n°1 des masters en management d'Allemagne. Accréditations triples AACSB, AMBA, EQUIS avec des débouchés majeurs à Francfort, Zurich et Londres.",
    career: ["Analyste en banque d'investissement", "Consultant McKinsey/BCG", "Product Manager"]
  },
  {
    id: 10,
    name: "MSc Environmental Engineering & Green Tech",
    universityId: "tub",
    faculty: "Faculty VI — Planning, Building, Environment",
    level: "Master",
    field: "Ingénierie & Technologie",
    language: "en",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 620,
    currency: "EUR",
    minAverage: 13.0,
    tests: ["IELTS (6.5) / TOEFL (87)"],
    deadline: "2027-04-30",
    description: "Programme novateur centré sur la transition énergétique, les énergies renouvelables et l'éco-conception dans le vibrant écosystème berlinois.",
    career: ["Ingénieur énergies renouvelables", "Auditeur environnemental", "Expert ville durable"]
  },

  // ITALIE
  {
    id: 11,
    name: "Laurea Magistrale — Computer Science & Engineering (Master en anglais)",
    universityId: "poli",
    faculty: "Scuola di Ingegneria Industriale e dell'Informazione (PoliMi)",
    level: "Master",
    field: "Informatique & IA",
    language: "en",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 3900, // Tarifs standard hors UE (fortement réduits ou nuls avec bourse DSU !)
    currency: "EUR",
    minAverage: 13.8,
    tests: ["IELTS (6.0+) / TOEFL (78+)", "GRE facultatif mais valorisé"],
    deadline: "2027-02-10",
    description: "Le master d'ingénierie logicielle le plus réputé d'Italie, au cœur du pôle économique de Milan. Éligible aux bourses d'exonération totale DSU.",
    career: ["Software Architect", "Cybersecurity Specialist", "IoT Systems Engineer"]
  },
  {
    id: 12,
    name: "Laurea Magistrale — Economics & International Finance",
    universityId: "bo",
    faculty: "Scuola di Economia e Management (Alma Mater Studiorum)",
    level: "Master",
    field: "Gestion & Finance",
    language: "en",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 2800, // Éligible bourse ER.GO
    currency: "EUR",
    minAverage: 12.8,
    tests: ["IELTS (6.0) / TOEFL iBT (80)"],
    deadline: "2027-02-28",
    description: "Programme rigoureux dispensé en anglais combinant théorie macroéconomique, économétrie avancée et finance quantitative.",
    career: ["Analyste financier", "Économiste de banque centrale", "Gestionnaire de risques"]
  },
  {
    id: 13,
    name: "Laurea Magistrale — Automotive Engineering (Génie Automobile)",
    universityId: "polito",
    faculty: "Collegio di Ingegneria Meccanica e Aerospaziale",
    level: "Master",
    field: "Ingénierie & Technologie",
    language: "en",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 2600,
    currency: "EUR",
    minAverage: 13.2,
    tests: ["IELTS (5.5 / 6.0)", "Pré-inscription Universitaly"],
    deadline: "2027-02-15",
    description: "Spécialisation d'exception dans la patrie de Ferrari, Maserati et Ducati. Cursus orienté véhicules électriques, propulsion hybride et conduite autonome.",
    career: ["Ingénieur motoriste", "Concepteur de chaîne cinématique", "Ingénieur dynamique véhicule"]
  },

  // CANADA
  {
    id: 14,
    name: "Baccalauréat en informatique (BSc — 3 ans)",
    universityId: "lav",
    faculty: "Faculté des sciences et de génie",
    level: "Licence",
    field: "Informatique & IA",
    language: "fr",
    languageReq: "B2",
    durationYears: 3,
    feePerYear: 16500, // CAD (éligible bourses d'exemption ciblées au Québec)
    currency: "CAD",
    minAverage: 13.0,
    tests: ["TCF-Tout Public / TEF (score B2) ou diplôme d'études secondaires francophone"],
    deadline: "2027-03-01",
    description: "Formation pratique et axée sur l'industrie canadienne avec de nombreuses opportunités de stages rémunérés au Québec.",
    career: ["Développeur Full-Stack", "Administrateur cloud", "Analyste programmeur"]
  },
  {
    id: 15,
    name: "B.A.A. en administration des affaires (HEC Montréal / UdeM)",
    universityId: "udem",
    faculty: "HEC Montréal — École de gestion affiliée",
    level: "Licence",
    field: "Gestion & Finance",
    language: "fr",
    languageReq: "B2",
    durationYears: 3,
    feePerYear: 18000, // CAD
    currency: "CAD",
    minAverage: 14.0,
    tests: ["TCF / TEF", "Très bon dossier académique au Bac tunisien"],
    deadline: "2027-03-01",
    description: "L'une des écoles de commerce les plus prestigieuses du continent américain, triplement accréditée, offrant des débouchés hors normes à Montréal et à l'international.",
    career: ["Auditeur financier", "Consultant en management", "Analyste d'affaires"]
  },
  {
    id: 16,
    name: "BEng Software Engineering (Génie Logiciel — McGill)",
    universityId: "mcgill",
    faculty: "Faculty of Engineering",
    level: "Licence",
    field: "Ingénierie & Technologie",
    language: "en",
    languageReq: "C1",
    durationYears: 4,
    feePerYear: 32000, // CAD
    currency: "CAD",
    minAverage: 15.5, // Très sélectif
    tests: ["IELTS (6.5 min 6.0 chaque bande) / TOEFL (90+)", "Excellence académique"],
    deadline: "2027-01-15",
    description: "Le fleuron académique du Canada. Formation intensive en conception logicielle de systèmes complexes, intelligence artificielle et sécurité informatique.",
    career: ["Software Engineer chez Big Tech", "Systems Architect", "Tech Entrepreneur"]
  },
  {
    id: 17,
    name: "BSc Data Science & Applied Statistics (UBC)",
    universityId: "ubc",
    faculty: "Faculty of Science (Vancouver Campus)",
    level: "Licence",
    field: "Informatique & IA",
    language: "en",
    languageReq: "C1",
    durationYears: 4,
    feePerYear: 31500, // CAD
    currency: "CAD",
    minAverage: 15.0,
    tests: ["IELTS (6.5) / TOEFL (90)", "Excellence en Mathématiques"],
    deadline: "2027-01-15",
    description: "Curriculum ultra-moderne combinant informatique, modélisation mathématique et statistiques avec le programme de stages coopératifs rémunérés (Co-op).",
    career: ["Data Scientist", "Machine Learning Analyst", "Statisticien de recherche"]
  },
  {
    id: 18,
    name: "Maîtrise en Informatique & Apprentissage Profond (UdeM / MILA)",
    universityId: "udem",
    faculty: "Département d'informatique et de recherche opérationnelle (DIRO) / MILA",
    level: "Master",
    field: "Informatique & IA",
    language: "fr",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 17500, // CAD
    currency: "CAD",
    minAverage: 15.0,
    tests: ["TCF / TEF", "Dossier scientifique d'excellence"],
    deadline: "2027-02-01",
    description: "Au sein du laboratoire de recherche fondé par Yoshua Bengio, l'épicentre mondial des réseaux neuronaux profonds et des architectures d'IA générative.",
    career: ["Chercheur en Deep Learning", "AI Research Scientist", "Directeur technique IA"]
  },

  // BELGIQUE
  {
    id: 19,
    name: "Master en Sciences Informatiques (ULB)",
    universityId: "ulb",
    faculty: "Faculté des Sciences — Département d'Informatique",
    level: "Master",
    field: "Informatique & IA",
    language: "fr",
    languageReq: "B2",
    durationYears: 2,
    feePerYear: 4175, // Droits complémentaires étudiants non-UE en Fédération Wallonie-Bruxelles
    currency: "EUR",
    minAverage: 13.0,
    tests: ["Dossier d'équivalence CESS / Licence tunisienne", "TCF / DELF B2"],
    deadline: "2027-03-31",
    description: "Enseignement théorique et pratique de haut niveau dans la capitale européenne, avec des spécialisations en cybersécurité et fouille de données.",
    career: ["Consultant IT européen", "Chef de projet logiciel", "Chercheur en informatique"]
  },
  {
    id: 20,
    name: "Master en Ingénieur de Gestion (Solvay Brussels School)",
    universityId: "ulb",
    faculty: "Solvay Brussels School of Economics and Management",
    level: "Master",
    field: "Gestion & Finance",
    language: "en",
    languageReq: "C1",
    durationYears: 2,
    feePerYear: 4175,
    currency: "EUR",
    minAverage: 14.0,
    tests: ["IELTS (7.0) / TOEFL (95)", "Solide background quantitatif"],
    deadline: "2027-03-31",
    description: "Diplôme prestigieux combinant management stratégique, technologies et modélisation analytique, réputé pour former les futurs dirigeants d'entreprises européennes.",
    career: ["Consultant en stratégie", "Banquier d'affaires", "Directeur des opérations"]
  }
];


// --- File: js/data/tests.js ---
/**
 * StudyWay Tunisia - Language & Aptitude Tests Guide for Tunisian Students
 */
const TESTS = [
  {
    name: "TCF (Test de Connaissance du Français) — Tout Public / DAP",
    category: "Français",
    description: "Test de référence pour les démarches Campus France Tunisie et les universités françaises. Évalue compréhension orale, structures de la langue et compréhension écrite (+ expression écrite/orale).",
    requiredLevel: "B2 minimum (généralement 400 à 499 points)",
    validity: "2 ans",
    targetCountries: ["France 🇫🇷", "Belgique 🇧🇪", "Canada 🇨🇦 (TCF Canada)"],
    centersTunisia: "Institut Français de Tunisie (IFT) — Pôles de Tunis (Rue de Paris), Sousse et Sfax.",
    approxCostTnd: "380 – 450 TND (selon épreuves complémentaires)",
    bookingAdvice: "Les sessions affichent complet très vite entre octobre et janvier. Réservez votre place 2 mois à l'avance !",
    officialUrl: "https://www.institutfrancais-tunisie.com/certifications-francais"
  },
  {
    name: "DELF B2 / DALF C1 (Diplômes d'Études en Langue Française)",
    category: "Français",
    description: "Diplôme national officiel délivré par le Ministère français de l'Éducation nationale. Contrairement au TCF, il est valable à vie !",
    requiredLevel: "B2 ou C1 (50/100 points minimum sans note éliminatoire < 5/25)",
    validity: "Valable à vie",
    targetCountries: ["France 🇫🇷", "Belgique 🇧🇪", "Suisse 🇨🇭"],
    centersTunisia: "Institut Français de Tunisie (IFT Tunis, Sousse, Sfax).",
    approxCostTnd: "280 – 350 TND",
    bookingAdvice: "Généralement 3 sessions par an en Tunisie (mars, mai, novembre). Excellente valeur car jamais périmé.",
    officialUrl: "https://www.france-education-international.fr/diplome/delf-tout-public"
  },
  {
    name: "IELTS Academic (International English Language Testing System)",
    category: "Anglais",
    description: "Le test d'anglais le plus largement reconnu au monde pour l'admission universitaire en Europe anglophone, au Canada et aux USA.",
    requiredLevel: "Score global de 6.0 à 7.5 (B2 à C1)",
    validity: "2 ans",
    targetCountries: ["Canada 🇨🇦", "Allemagne 🇩🇪", "Italie 🇮🇹", "Tous pays"],
    centersTunisia: "British Council Tunisie (Les Berges du Lac, Tunis) — Format papier ou sur ordinateur.",
    approxCostTnd: "720 – 780 TND",
    bookingAdvice: "Résultats disponibles en 3 à 5 jours pour le test sur ordinateur. Plusieurs sessions chaque semaine à Tunis.",
    officialUrl: "https://www.britishcouncil.tn/fr/examen/ielts"
  },
  {
    name: "TOEFL iBT (Test of English as a Foreign Language)",
    category: "Anglais",
    description: "Test internet standardisé très prisé pour les admissions en Amérique du Nord et les écoles de commerce et universités techniques européennes.",
    requiredLevel: "Score de 80 à 100/120 (équivalent B2-C1)",
    validity: "2 ans",
    targetCountries: ["Canada 🇨🇦", "Allemagne 🇩🇪", "Italie 🇮🇹", "France 🇫🇷"],
    centersTunisia: "Amideast Tunisie (Tunis - Cité El Khadra et Sousse).",
    approxCostTnd: "Environ 220 USD (~680 TND)",
    bookingAdvice: "Paiement en ligne par carte internationale ou bon d'achat auprès d'Amideast.",
    officialUrl: "https://www.amideast.org/tunisia/take-a-test/toefl-in-tunisia"
  },
  {
    name: "TestDaF (Test Deutsch als Fremdsprache)",
    category: "Allemand",
    description: "L'examen d'admission linguistique standard pour suivre des études supérieures dispensées en langue allemande dans toutes les universités en Allemagne.",
    requiredLevel: "Niveau TDN 4 dans chacune des 4 épreuves (4x4) pour valider le niveau C1",
    validity: "Illimitée",
    targetCountries: ["Allemagne 🇩🇪", "Autriche 🇦🇹"],
    centersTunisia: "Goethe-Institut Tunis (Rue d'Iran, Lafayette, Tunis).",
    approxCostTnd: "Environ 550 – 620 TND",
    bookingAdvice: "Environ 6 sessions par an. Exige une préparation rigoureuse de 8 à 12 mois pour les faux débutants.",
    officialUrl: "https://www.goethe.de/ins/tn/fr/spr/prf/tda.html"
  },
  {
    name: "TEF Canada (Test d'Évaluation de Français)",
    category: "Français",
    description: "Test officiel reconnu par Immigration, Réfugiés et Citoyenneté Canada (IRCC) pour les démarches d'études et d'immigration économique au Canada.",
    requiredLevel: "Niveaux de compétence linguistique canadiens (NCLC 7+)",
    validity: "2 ans",
    targetCountries: ["Canada 🇨🇦", "Québec"],
    centersTunisia: "Institut Français de Tunisie et centres agréés Le Français des Affaires à Tunis.",
    approxCostTnd: "650 – 720 TND",
    bookingAdvice: "Indispensable pour valoriser les points de langue dans le bassin Entrée Express ou les permis d'études canadiens.",
    officialUrl: "https://www.lefrancaisdesaffaires.fr/tests-diplomes/test-evaluation-francais-tef/"
  },
  {
    name: "GMAT / GRE (Graduate Management Admission Test)",
    category: "Aptitude & Gestion",
    description: "Tests d'aptitude standardisés (raisonnement quantitatif, verbal et logique) exigés par les meilleurs Masters en Finance, Management et ingénierie informatique de pointe.",
    requiredLevel: "GMAT 600+ (sur 800) ou score percentile élevé",
    validity: "5 ans",
    targetCountries: ["Allemagne 🇩🇪 (Mannheim, TUM)", "Canada 🇨🇦", "Italie 🇮🇹"],
    centersTunisia: "Centres de test Pearson VUE agréés à Tunis (ex: Netcom / Amideast).",
    approxCostTnd: "Environ 250 – 275 USD (~800 TND)",
    bookingAdvice: "Nécessite au moins 3 à 4 mois de préparation intensive des concepts quantitatifs en anglais.",
    officialUrl: "https://www.mba.com/exams/gmat-focus-edition"
  }
];


// --- File: js/data/guide-data.js ---
/**
 * StudyWay Tunisia - Guide Data: Roadmap, FAQ & Administrative Glossary
 */
const ROADMAP = [
  {
    step: "01",
    timeframe: "12 à 18 mois avant le départ",
    title: "Définition du projet académique & Orientation",
    description: "Cibler vos filières, niveaux d'études (Licence, Master, Ingénieur) et pays de prédilection. Faire le point sur votre moyenne académique, vos points forts et votre budget familial prévisionnel en Dinars Tunisiens (TND).",
    tips: "Visitez les salons d'études à Tunis (Salon Campus France, Journées DAAD, Salons EduCanada). Consultez les classements et prérequis de chaque université."
  },
  {
    step: "02",
    timeframe: "10 à 12 mois avant (Septembre - Décembre)",
    title: "Préparation & Passage des tests de langue",
    description: "Inscrivez-vous rapidement aux sessions d'examens linguistiques en Tunisie (TCF / DELF à l'IFT, IELTS au British Council, TestDaF au Goethe-Institut). Les sessions se remplissent très rapidement en Tunisie.",
    tips: "Anticipez le délai de délivrance des attestations officielles (parfois 3 à 4 semaines) pour ne pas rater les deadlines des plateformes !"
  },
  {
    step: "03",
    timeframe: "8 à 10 mois avant (Novembre - Février)",
    title: "Dépôt des candidatures & Entretiens pédagogiques",
    description: "Soumission des dossiers sur les plateformes officielles : Études en France (Campus France Tunisie pour la France), uni-assist ou portails directs (Allemagne), Universitaly (Italie) ou portails des universités canadiennes et belges.",
    tips: "Passez l'entretien Campus France Tunisie avec sérénité : préparez votre projet professionnel, vos motivations et la cohérence de votre parcours."
  },
  {
    step: "04",
    timeframe: "4 à 6 mois avant (Mars - Mai)",
    title: "Réception des admissions & Montage financier",
    description: "Faites votre choix définitif parmi les acceptations reçues. Lancez le dossier financier : ouverture du compte bloqué en devises (Sperrkonto allemand chez Coracle/Fintiba, compte bloqué France/Belgique), ou montage du dossier de prise en charge par votre garant.",
    tips: "Consultez votre banque en Tunisie pour les formalités de l'allocation pour études de la Banque Centrale de Tunisie (BCT)."
  },
  {
    step: "05",
    timeframe: "2 à 4 mois avant (Juin - Août)",
    title: "Demande de visa d'études & Données biométriques",
    description: "Finalisation de la procédure pré-consulaire, réservation du rendez-vous chez TLScontact Tunis, Visametric ou VFS Global. Dépôt d'un dossier consulaire complet et rigoureux.",
    tips: "Ne laissez aucun document manquant. Les délais consulaires pendant l'été en Tunisie peuvent atteindre 3 à 6 semaines en raison du pic de demandes."
  },
  {
    step: "06",
    timeframe: "1 à 2 mois avant & Arrivée sur place",
    title: "Réservation du logement, billet d'avion & Installation",
    description: "Recherche de logement (résidences CROUS, logements privés, colocation), réservation du vol direct au départ de Tunis-Carthage, validation du titre de séjour en ligne (OFII en France, Anmeldung en Allemagne, Permesso di Soggiorno en Italie).",
    tips: "Rejoignez les associations d'étudiants tunisiens à l'étranger (ATUGE, etc.) qui organisent des accueils et partagent de précieux bons plans logement."
  }
];
const FAQ_ITEMS = [
  {
    q: "Quelles sont les démarches spécifiques pour les étudiants résidant en Tunisie ?",
    a: "Pour la France, la procédure 'Études en France' via Campus France Tunisie est obligatoire avant toute demande de visa auprès de TLScontact. Pour l'Allemagne, la plupart des candidatures passent par uni-assist, et le visa nécessite un compte bloqué (Sperrkonto) ou une prise en charge. Pour l'Italie, la pré-inscription passe par Universitaly et nécessite la Déclaration de Valeur (Dichiarazione di Valore). Pour le Canada, il faut une admission officielle, le CAQ pour le Québec, puis la demande en ligne sur IRCC avec biométrie chez VFS Global Tunis."
  },
  {
    q: "Faut-il faire traduire et légaliser ses diplômes tunisiens ?",
    a: "Oui, la majorité des universités étrangères exigent des copies certifiées conformes et traduites par un traducteur assermenté. En Tunisie, la démarche standard comprend : 1) Certification conforme à la municipalité (Baladiya), 2) Authentification au Ministère de l'Enseignement Supérieur (avenue de France, Tunis), 3) Légalisation au Ministère des Affaires Étrangères (Belvédère, Tunis), 4) Traduction assermentée dans la langue du pays cible (français, anglais ou allemand)."
  },
  {
    q: "Comment fonctionne le compte bloqué et l'allocation pour études de la Banque Centrale de Tunisie (BCT) ?",
    a: "La réglementation des changes en Tunisie permet aux étudiants poursuivant des études supérieures à l'étranger de transférer chaque année des devises (euros ou dollars canadiens) sous le régime de l'allocation pour études de la BCT. Cela couvre les frais de scolarité sur présentation de la facture universitaire et une allocation mensuelle pour les frais de séjour. Pour l'Allemagne, vous pouvez transférer les 11 904 € requis directement vers un compte bloqué agréé (Fintiba, Coracle, Expatrio) dès réception de votre admission."
  },
  {
    q: "Comment est calculé le score de compatibilité StudyWay ?",
    a: "Le score de compatibilité (sur 100%) est un outil intelligent d'aide à la décision. Il prend en compte : 1) L'adéquation des pays souhaités (20%), 2) Le niveau visé (Licence/Master - 15%), 3) Le domaine d'études (10%), 4) Votre moyenne académique tunisienne par rapport à la sélectivité de la formation (20%), 5) Votre niveau de langue certifié (20%), et 6) Votre budget annuel familial prévisionnel (15%). C'est un indicateur d'aide à l'orientation et non une promesse d'admission."
  },
  {
    q: "Puis-je travailler légalement pendant mes études à l'étranger ?",
    a: "Oui, tous les pays proposés permettent aux étudiants internationaux de travailler à temps partiel : France jusqu'à 964 heures/an (~20h/semaine), Allemagne jusqu'à 140 jours complets/an, Italie jusqu'à 20 heures/semaine, Canada jusqu'à 24 heures/semaine hors campus et temps plein pendant les vacances, Belgique jusqu'à 20 heures/semaine. Attention : ces revenus d'appoint ne peuvent en aucun cas remplacer la garantie financière initiale exigée pour l'octroi du visa !"
  },
  {
    q: "Existe-t-il des bourses accessibles aux étudiants tunisiens ?",
    a: "Absolument ! Parmi les plus réputées : les bourses France Excellence Eiffel (très prestigieuses pour Master/Doctorat), les bourses de mobilité de l'Institut Français de Tunisie (IFT), les bourses du DAAD pour l'Allemagne, les bourses régionales DSU en Italie (qui peuvent financer les frais universitaires + logement + 6 000 à 7 000 €/an en fonction du revenu familial), et les bourses d'exemption des frais majorés au Québec."
  },
  {
    q: "Comment trouver un logement étudiant avant d'arriver ?",
    a: "En France : postuler aux résidences CROUS (plateforme Trouverunlogement.lescrous.fr), chercher sur Lokaviz, Studapart, ou résidences étudiantes privées. En Allemagne : postuler auprès du Studentenwerk (dès réception de l'admission car les listes d'attente sont longues) ou sur WG-Gesucht. En Italie : résidences universitaires régionales (ER.GO, EDISU, etc.) ou plateformes comme Uniplaces/HousingAnywhere."
  }
];
const GLOSSARY = [
  {
    term: "VLS-TS",
    country: "France",
    definition: "Visa Long Séjour valant Titre de Séjour. Permet d'entrer en France et de séjourner légalement pendant un an sans avoir à demander une carte de séjour en préfecture. Il doit être validé en ligne dans les 3 mois suivant l'arrivée."
  },
  {
    term: "Campus France Tunisie",
    country: "France",
    definition: "Établissement public français basé à Tunis chargé de la promotion de l'enseignement supérieur français, de la gestion des candidatures en ligne (procédure Études en France) et du passage de l'entretien pédagogique."
  },
  {
    term: "Sperrkonto (Compte bloqué)",
    country: "Allemagne",
    definition: "Compte bancaire obligatoire pour le visa étudiant allemand. Il doit être alimenté de la somme minimale exigée (11 904 €) et débloque automatiquement un montant mensuel fixe (992 €) pour vos dépenses une fois en Allemagne."
  },
  {
    term: "Uni-assist",
    country: "Allemagne",
    definition: "Organisme centralisateur allemand qui réceptionne les dossiers de candidatures des étudiants internationaux, vérifie l'authenticité et l'équivalence des diplômes étrangers, et transmet les dossiers admissibles aux universités."
  },
  {
    term: "Dichiarazione di Valore (DoV)",
    country: "Italie",
    definition: "Document officiel délivré par les services consulaires italiens à Tunis attestant de la validité et de la valeur académique du diplôme tunisien dans le système éducatif italien."
  },
  {
    term: "Universitaly",
    country: "Italie",
    definition: "Portail officiel du Ministère italien de l'Université et de la Recherche (MUR) sur lequel tout étudiant non-européen doit obligatoirement effectuer sa pré-inscription avant la demande de visa."
  },
  {
    term: "CAQ (Certificat d'Acceptation du Québec)",
    country: "Canada",
    definition: "Document légal d'immigration délivré par le Ministère de l'Immigration du Québec (MIFI). Il est indispensable pour obtenir le permis d'études fédéral canadien si votre établissement se trouve au Québec."
  },
  {
    term: "Allocation pour études (BCT)",
    country: "Tunisie",
    definition: "Régime officiel de la Banque Centrale de Tunisie permettant aux parents ou tuteurs de transférer légalement des fonds en devises depuis un compte bancaire en Tunisie vers le compte de l'étudiant à l'étranger."
  },
  {
    term: "TLScontact & VFS Global",
    country: "Tunisie",
    definition: "Centres prestataires officiels agréés par les ambassades et consulats à Tunis pour la prise de rendez-vous, la réception physique des dossiers de visas et le recueil des données biométriques."
  }
];


// --- File: js/services/storage.js ---
/**
 * StudyWay Tunisia - Storage Service (LocalStorage abstraction & Backup)
 */

const PREFIX = "sw_";
const Storage = {
  // Optional hooks (set by the Auth service when the database API is active)
  onSet: null,
  onRemove: null,

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(PREFIX + key);
      return item !== null ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`[Storage] Error reading ${key}:`, e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      if (this.onSet) this.onSet(key, value);
      return true;
    } catch (e) {
      console.error(`[Storage] Error writing ${key}:`, e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key);
      if (this.onRemove) this.onRemove(key);
    } catch (e) {
      console.error(`[Storage] Error removing ${key}:`, e);
    }
  },

  clearAll() {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX));
      keys.forEach(k => localStorage.removeItem(k));
    } catch (e) {
      console.error("[Storage] Error clearing storage:", e);
    }
  },

  // Export all application data as a downloadable JSON file
  exportBackup() {
    const backup = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(PREFIX)) {
        try {
          backup[key.replace(PREFIX, "")] = JSON.parse(localStorage.getItem(key));
        } catch (e) {
          backup[key.replace(PREFIX, "")] = localStorage.getItem(key);
        }
      }
    }

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `studyway_tunisia_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // Import JSON backup
  importBackup(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (typeof data !== "object" || data === null) {
        throw new Error("Format de fichier de sauvegarde invalide.");
      }
      Object.entries(data).forEach(([k, v]) => {
        this.set(k, v);
      });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // Write without triggering the sync hook (used when loading data from the server)
  setSilent(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  },

  removeSilent(key) {
    try { localStorage.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
  }
};


// --- File: js/services/auth.js ---
/**
 * StudyWay Tunisia - Authentication & Session Service
 */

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
const Auth = {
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


// --- File: js/services/budget.js ---
/**
 * StudyWay Tunisia - Budget, Currency & Date Service
 */
const BudgetService = {
  // Get active currency preference ('EUR' or 'TND')
  getCurrentCurrency() {
    return Storage.get("preferred_currency", CONFIG.DEFAULT_CURRENCY);
  },

  setCurrency(curr) {
    if (curr === "EUR" || curr === "TND") {
      Storage.set("preferred_currency", curr);
    }
  },

  // Convert any amount to the desired target currency
  convert(amount, fromCurrency, toCurrency) {
    if (fromCurrency === toCurrency) return amount;

    // Convert from source to TND baseline first
    let amountInTnd = amount;
    if (fromCurrency === "EUR") {
      amountInTnd = amount * CONFIG.EXCHANGE_RATES.EUR_TO_TND;
    } else if (fromCurrency === "CAD") {
      amountInTnd = amount * CONFIG.EXCHANGE_RATES.CAD_TO_TND;
    }

    // Convert from TND baseline to target currency
    if (toCurrency === "TND") return amountInTnd;
    if (toCurrency === "EUR") return amountInTnd * CONFIG.EXCHANGE_RATES.TND_TO_EUR;
    if (toCurrency === "CAD") return amountInTnd * CONFIG.EXCHANGE_RATES.TND_TO_CAD;

    return amount;
  },

  // Format currency with symbol and French locale
  format(amountInEurOrCad, sourceCurrency = "EUR", overrideTargetCurrency = null) {
    const target = overrideTargetCurrency || this.getCurrentCurrency();
    const converted = this.convert(amountInEurOrCad, sourceCurrency, target);
    const rounded = Math.round(converted);

    if (target === "TND") {
      return rounded.toLocaleString("fr-FR") + " DT";
    } else if (target === "CAD") {
      return rounded.toLocaleString("fr-FR") + " $ CAD";
    }
    return rounded.toLocaleString("fr-FR") + " €";
  },

  // Helper to format both EUR and TND together: e.g. "2 770 € (~9 280 DT)"
  formatDual(amountInEurOrCad, sourceCurrency = "EUR") {
    const primary = this.format(amountInEurOrCad, sourceCurrency, "EUR");
    const tnd = this.format(amountInEurOrCad, sourceCurrency, "TND");
    return `${primary} (${tnd})`;
  },

  // Calculate annual budget for a program
  calculateProgramBudget(program) {
    const uni = UNIVERSITIES.find(u => u.id === program.universityId);
    if (!uni) return null;

    const country = COUNTRIES[uni.country];
    if (!country) return null;

    const monthlyLiving = country.livingCostPerMonth;
    const annualLiving = monthlyLiving * 12;

    // Itemized breakdown in native country currency
    const isCad = program.currency === "CAD";
    const srcCurrency = isCad ? "CAD" : "EUR";

    // Convert standard items to program currency if needed
    const flightInSrc = isCad ? country.flightRoundTrip * CONFIG.EXCHANGE_RATES.EUR_TO_CAD : country.flightRoundTrip;
    const visaFeeInSrc = country.visaFee;
    const campusFeeInSrc = country.campusFranceFee;
    const insuranceInSrc = country.insuranceAnnual;

    const breakdown = {
      "Frais de scolarité": program.feePerYear,
      "Logement & Résidence (12 mois)": annualLiving * 0.45,
      "Alimentation & Vie quotidienne": annualLiving * 0.28,
      "Transport local étudiant": annualLiving * 0.07,
      "Assurance maladie & Mutuelle": insuranceInSrc,
      "Frais de visa & Biométrie": visaFeeInSrc,
      "Frais de dossier / Procédure": campusFeeInSrc,
      "Billet d'avion A/R Tunis": flightInSrc,
      "Dépenses diverses & Installation": annualLiving * 0.20
    };

    const totalInSrc = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
    const totalInEur = this.convert(totalInSrc, srcCurrency, "EUR");
    const totalInTnd = this.convert(totalInSrc, srcCurrency, "TND");

    return {
      currency: srcCurrency,
      breakdown,
      totalNative: totalInSrc,
      totalEur: totalInEur,
      totalTnd: totalInTnd
    };
  },

  // Date formatting helpers
  formatDate(dateString) {
    if (!dateString) return "—";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (e) {
      return dateString;
    }
  },

  getDaysRemaining(dateString) {
    if (!dateString) return 0;
    const target = new Date(dateString);
    const now = new Date();
    // Normalize to midnight
    target.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    const diffTime = target - now;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
};


// --- File: js/services/scoring.js ---
/**
 * StudyWay Tunisia - Compatibility Scoring Algorithm
 */



const LEVEL_RANKS = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
  C2: 5
};
const ScoringService = {
  /**
   * Calculates a match score (0 to 100%) between a program and a student's profile.
   * Returns null if profile is not configured.
   */
  calculateScore(program, profile) {
    if (!profile || !profile.level) {
      return null;
    }

    const uni = UNIVERSITIES.find(u => u.id === program.universityId);
    if (!uni) return null;

    let totalScore = 0;
    const details = {};

    // 1. Destination Country Match (Max 20 pts)
    if (profile.preferredCountries && profile.preferredCountries.length > 0) {
      if (profile.preferredCountries.includes(uni.country)) {
        details.country = 20;
      } else {
        details.country = 0;
      }
    } else {
      details.country = 10; // Neutral if no preference
    }
    totalScore += details.country;

    // 2. Study Level Match (Max 15 pts)
    if (profile.level === program.level) {
      details.level = 15;
    } else if (profile.level === "Master" && program.level === "Cycle d'Ingénieur") {
      details.level = 13; // Highly compatible in Tunisia
    } else {
      details.level = 0;
    }
    totalScore += details.level;

    // 3. Field of Study Match (Max 10 pts)
    if (!profile.field || profile.field === "Indifférent" || profile.field === program.field) {
      details.field = 10;
    } else {
      details.field = 2;
    }
    totalScore += details.field;

    // 4. Academic Average / GPA Match (/20) (Max 20 pts)
    if (profile.average) {
      const studentAvg = parseFloat(profile.average);
      const programMin = program.minAverage;

      if (studentAvg >= programMin) {
        details.gpa = 20;
      } else {
        const gap = programMin - studentAvg;
        // Subtract 5 pts per point below requirement, minimum 0
        details.gpa = Math.max(0, Math.round(20 - (gap * 6)));
      }
    } else {
      details.gpa = 10; // Neutral
    }
    totalScore += details.gpa;

    // 5. Language Proficiency Match (Max 20 pts)
    const requiredLevelRank = LEVEL_RANKS[program.languageReq] ?? 3; // Default B2
    const studentLevelStr = profile.languages?.[program.language];
    const studentLevelRank = studentLevelStr ? LEVEL_RANKS[studentLevelStr] : -1;

    if (studentLevelRank >= requiredLevelRank) {
      details.language = 20;
    } else if (studentLevelRank >= 0) {
      // Partial credit if candidate has some knowledge
      details.language = Math.round(20 * (studentLevelRank + 1) / (requiredLevelRank + 1));
    } else {
      details.language = 0;
    }
    totalScore += details.language;

    // 6. Budget Compatibility (Max 15 pts)
    if (profile.budgetEur && profile.budgetEur > 0) {
      const progBudget = BudgetService.calculateProgramBudget(program);
      const totalProgEur = progBudget ? progBudget.totalEur : 12000;

      if (totalProgEur <= profile.budgetEur) {
        details.budget = 15;
      } else {
        const ratio = profile.budgetEur / totalProgEur;
        details.budget = Math.max(0, Math.round(15 * ratio));
      }
    } else {
      details.budget = 10; // Neutral
    }
    totalScore += details.budget;

    const finalScore = Math.min(100, Math.max(0, Math.round(totalScore)));

    return {
      score: finalScore,
      details,
      isHigh: finalScore >= 75,
      isMedium: finalScore >= 50 && finalScore < 75,
      isLow: finalScore < 50
    };
  }
};


// --- File: js/components/toast.js ---
/**
 * StudyWay Tunisia - Toast Notification Manager
 */
const Toast = {
  container: null,

  init() {
    if (!this.container) {
      let el = document.getElementById("toast-container");
      if (!el) {
        el = document.createElement("div");
        el.id = "toast-container";
        el.className = "toast-container";
        document.body.appendChild(el);
      }
      this.container = el;
    }
  },

  show(message, type = "info", duration = 3500) {
    this.init();

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "warning") icon = "⚠️";
    if (type === "danger") icon = "❌";

    toast.innerHTML = `
      <span style="font-size: 1.1rem;">${icon}</span>
      <div style="flex: 1;">${message}</div>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  },

  success(msg, duration) { this.show(msg, "success", duration); },
  warning(msg, duration) { this.show(msg, "warning", duration); },
  error(msg, duration) { this.show(msg, "danger", duration); },
  info(msg, duration) { this.show(msg, "info", duration); }
};


// --- File: js/components/modal.js ---
/**
 * StudyWay Tunisia - Modal Dialog Manager
 */
const Modal = {
  activeModal: null,

  open(title, contentHtml, footerHtml = "") {
    this.close();

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "app-modal";

    overlay.innerHTML = `
      <div class="modal-container" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3 class="modal-title">${title}</h3>
          <button class="modal-close" aria-label="Fermer" id="modal-close-btn">&times;</button>
        </div>
        <div class="modal-body">
          ${contentHtml}
        </div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ""}
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    this.activeModal = overlay;

    // Event listeners
    overlay.querySelector("#modal-close-btn").addEventListener("click", () => this.close());
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) this.close();
    });

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        this.close();
        document.removeEventListener("keydown", handleEsc);
      }
    };
    document.addEventListener("keydown", handleEsc);
  },

  close() {
    const existing = document.getElementById("app-modal");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
      document.body.style.overflow = "";
      this.activeModal = null;
    }
  }
};


// --- File: js/components/navbar.js ---
/**
 * StudyWay Tunisia - Header & Navigation Component
 */
function renderNavbar(state) {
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
        <span class="logo-badge">Tunisie 🇹🇳</span>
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


// --- File: js/components/chatbot.js ---
/**
 * StudyWay Tunisia - Intelligent Chatbot Counselor ("Mohamed Salah")
 */
const Chatbot = {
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
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment fonctionne Campus France Tunisie ?')">🇫🇷 Campus France</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Quel est le montant du compte bloqué en Allemagne ?')">🇩🇪 Compte bloqué</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment étudier au Canada et obtenir le CAQ ?')">🇨🇦 Canada & CAQ</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment obtenir les bourses DSU en Italie ?')">🇮🇹 Bourses Italie</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment transférer mon allocation études avec la BCT ?')">🏦 Banque Centrale (BCT)</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Comment faire légaliser mes diplômes tunisiens ?')">📜 Légalisation diplômes</button>
          <button class="suggestion-chip" onclick="window.app.chatbot.sendMessage('Où passer le TCF ou le DELF en Tunisie ?')">🗣️ TCF à l\'IFT</button>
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
            <div>${m.text}</div>
            ${m.actions && m.actions.length ? `
              <div class="chat-actions">
                ${m.actions.map(act => {
                  if (act.query) {
                    return `<button class="chat-action-btn" onclick="window.app.chatbot.sendMessage('${escapeQuotes(act.query)}')">${escapeHtml(act.label)}</button>`;
                  } else if (act.programId) {
                    return `<button class="chat-action-btn" onclick="window.app.showProgramDetail(${act.programId}); window.app.chatbot.close();">${escapeHtml(act.label)}</button>`;
                  } else if (act.filter) {
                    return `<button class="chat-action-btn" onclick="window.app.setSearchFilter(${JSON.stringify(act.filter).replace(/"/g, '&quot;')}); window.app.navigate('search'); window.app.chatbot.close();">${escapeHtml(act.label)}</button>`;
                  } else if (act.view) {
                    return `<button class="chat-action-btn" onclick="window.app.navigate('${act.view}', '${act.tab || act.country || ''}'); window.app.chatbot.close();">${escapeHtml(act.label)}</button>`;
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


// --- File: js/views/home.js ---
/**
 * StudyWay Tunisia - Home View
 */
function renderHome(state, router) {
  const currentCurrency = BudgetService.getCurrentCurrency();

  return `
    <!-- Hero Banner -->
    <section class="hero-banner">
      <div class="hero-content">
      <div class="hero-pill">
        <span>🇹🇳</span> Plateforme d'accompagnement · Étudiants & Bacheliers Tunisiens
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
              <span style="font-size: 2.5rem; line-height: 1;">${country.flag}</span>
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


// --- File: js/views/search.js ---
/**
 * StudyWay Tunisia - Program Search & Filter Catalog View
 */
function renderSearch(state) {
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
                <span class="flag-pill">${c.flag} ${c.name}</span>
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


// --- File: js/views/program-detail.js ---
/**
 * StudyWay Tunisia - Program Detail View & Modal Formatter
 */
function renderProgramDetail(programId) {
  const p = PROGRAMS.find(prog => prog.id === Number(programId));
  if (!p) {
    return `
      <div class="card" style="text-align: center; padding: 3rem;">
        <h2>Formation introuvable</h2>
        <p>La formation demandée n'existe pas ou a été retirée du catalogue.</p>
        <button class="btn btn-primary" onclick="window.app.navigate('search')">Retourner au catalogue</button>
      </div>
    `;
  }

  const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
  const c = COUNTRIES[u.country];
  const profile = Storage.get("profile", null);
  const scoreData = ScoringService.calculateScore(p, profile);
  const budgetObj = BudgetService.calculateProgramBudget(p);
  const daysLeft = BudgetService.getDaysRemaining(p.deadline);
  const favorites = Storage.get("favs", []);
  const isFav = favorites.includes(p.id);
  const compared = (window.app.state.comparedIds || []).includes(p.id);
  const source = SOURCES.find(s => s.id === u.sourceId) || SOURCES[0];
  const currentCurrency = BudgetService.getCurrentCurrency();

  return `
    <div style="margin-bottom: 1.5rem;">
      <button class="btn btn-sm btn-outline" onclick="window.app.navigate('search')">
        ← Retour au catalogue
      </button>
    </div>

    <!-- Header Section -->
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="flex-between">
        <div>
          <span class="flag-pill">${c.flag} ${c.name}</span>
          <span class="tag" style="margin-left: 0.5rem;">${u.city}</span>
          <span class="tag">${u.ranking}</span>
        </div>
        ${scoreData ? `
          <div class="score-badge ${scoreData.isHigh ? 'high' : (scoreData.isMedium ? 'medium' : 'low')}" style="font-size: 1rem; padding: 0.4rem 1rem;">
            🎯 Compatibilité : ${scoreData.score}%
          </div>
        ` : ''}
      </div>

      <h1 style="font-size: 1.85rem; margin: 0.75rem 0 0.25rem;">${escapeHtml(p.name)}</h1>
      <p style="font-size: 1.05rem; font-weight: 600; color: var(--color-primary); margin-bottom: 0.5rem;">
        ${escapeHtml(u.name)} · <span style="color: var(--text-muted); font-weight: 400;">${escapeHtml(p.faculty)}</span>
      </p>

      <div class="row" style="margin-top: 1rem;">
        <button class="btn btn-primary" onclick="window.app.applyToProgram(${p.id})">
          📝 Créer une candidature
        </button>
        <button class="btn btn-outline btn-favorite ${isFav ? 'active' : ''}" onclick="window.app.toggleFavorite(${p.id}); window.app.render();">
          ${isFav ? '❤️ Retirer des favoris' : '🤍 Ajouter aux favoris'}
        </button>
        <button class="btn btn-outline" onclick="window.app.toggleCompare(${p.id}); window.app.render();">
          ${compared ? '✓ Dans le comparateur' : '⚖️ Comparer'}
        </button>
        <button class="btn btn-outline" onclick="window.print()">
          🖨️ Imprimer la fiche
        </button>
      </div>
    </div>

    <!-- 4 Key Grid Cards -->
    <div class="grid grid-2" style="margin-bottom: 1.5rem;">
      <!-- Academic Specs -->
      <div class="card">
        <h3>Caractéristiques académiques</h3>
        <table style="margin-top: 0.5rem;">
          <tr><td><b>Niveau d'études</b></td><td>${p.level}</td></tr>
          <tr><td><b>Domaine d'études</b></td><td>${p.field}</td></tr>
          <tr><td><b>Durée normale</b></td><td>${p.durationYears} an(s)</td></tr>
          <tr><td><b>Langue d'enseignement</b></td><td>${CONFIG.LANGUAGE_NAMES[p.language]} (Exigence : <b>${p.languageReq}</b>)</td></tr>
          <tr>
            <td><b>Frais de scolarité</b></td>
            <td><b>${BudgetService.formatDual(p.feePerYear, p.currency)}</b> / an</td>
          </tr>
        </table>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 0.85rem;">
          ${escapeHtml(p.description)}
        </p>
      </div>

      <!-- Admission & Deadlines -->
      <div class="card">
        <h3>Critères d'admission & Deadlines</h3>
        <table style="margin-top: 0.5rem;">
          <tr>
            <td><b>Moyenne indicative</b></td>
            <td>
              <b style="color: var(--color-primary);">${p.minAverage} / 20</b>
              <div class="input-help">Basé sur le Bac ou la Licence en Tunisie</div>
            </td>
          </tr>
          <tr>
            <td><b>Tests acceptés</b></td>
            <td>${p.tests.map(t => `<span class="tag" style="margin: 2px;">${escapeHtml(t)}</span>`).join('')}</td>
          </tr>
          <tr>
            <td><b>Date limite de dépôt</b></td>
            <td>
              <b>${BudgetService.formatDate(p.deadline)}</b>
              <span class="${daysLeft <= 30 ? 'warn' : 'mu'}" style="margin-left: 0.5rem;">
                (${daysLeft > 0 ? `Il reste ${daysLeft} jours` : 'Session clôturée'})
              </span>
            </td>
          </tr>
          <tr>
            <td><b>Débouchés clés</b></td>
            <td>${p.career.join(', ')}</td>
          </tr>
        </table>

        ${scoreData ? `
          <div class="country-info-box" style="margin-top: 1rem;">
            <b>Détail de votre compatibilité (${scoreData.score}%) :</b>
            <div style="font-size: 0.82rem; margin-top: 0.25rem;">
              Pays : ${scoreData.details.country}/20 · Niveau : ${scoreData.details.level}/15 · Domaine : ${scoreData.details.field}/10 · Moyenne : ${scoreData.details.gpa}/20 · Langue : ${scoreData.details.language}/20 · Budget : ${scoreData.details.budget}/15
            </div>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- Annual Budget Breakdown -->
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="flex-between">
        <h3>Estimation du Budget Annuel Réaliste</h3>
        <div class="currency-toggle">
          <button class="currency-btn ${currentCurrency === 'EUR' ? 'active' : ''}" onclick="window.app.toggleCurrency('EUR')">EUR (€)</button>
          <button class="currency-btn ${currentCurrency === 'TND' ? 'active' : ''}" onclick="window.app.toggleCurrency('TND')">TND (DT)</button>
        </div>
      </div>
      <p class="card-subtitle">
        Calculé pour un étudiant tunisien (frais de scolarité, logement en Cité U / privé, nourriture, transport local, visa et vol Tunis A/R).
      </p>

      <div class="table-responsive" style="margin-top: 1rem;">
        <table>
          <thead>
            <tr>
              <th>Poste de dépense</th>
              <th style="text-align: right;">Montant estimé (${currentCurrency})</th>
              <th style="text-align: right;">Équivalent Dinars (TND)</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(budgetObj.breakdown).map(([item, amount]) => `
              <tr>
                <td>${item}</td>
                <td style="text-align: right;"><b>${BudgetService.format(amount, budgetObj.currency)}</b></td>
                <td style="text-align: right; color: var(--text-muted);">${BudgetService.format(amount, budgetObj.currency, 'TND')}</td>
              </tr>
            `).join('')}
            <tr style="background-color: var(--bg-secondary); font-size: 1.05rem;">
              <td><b>TOTAL ANNUEL ESTIMÉ</b></td>
              <td style="text-align: right; color: var(--color-primary); font-weight: 800;">
                ${BudgetService.format(budgetObj.totalNative, budgetObj.currency)}
              </td>
              <td style="text-align: right; font-weight: 700; color: var(--color-gold);">
                ${BudgetService.format(budgetObj.totalNative, budgetObj.currency, 'TND')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="input-help" style="margin-top: 0.75rem;">
        ℹ️ Les dépenses de séjour peuvent être partiellement financées par un job étudiant légal sur place ou une bourse au mérite.
      </div>
    </div>

    <!-- Documents & Procedure -->
    <div class="grid grid-2" style="margin-bottom: 1.5rem;">
      <div class="card">
        <h3>Dossier de candidature & Documents requis</h3>
        <p class="card-subtitle">Pièces justificatives requises pour les étudiants titulaires de diplômes tunisiens :</p>
        <ul style="padding-left: 1.25rem; margin-top: 0.75rem; font-size: 0.92rem; color: var(--text-secondary); line-height: 1.7;">
          <li><b>Diplôme & relevés :</b> Baccalauréat tunisien et relevés de notes de toutes les années universitaires</li>
          <li><b>Traductions :</b> Traductions assermentées en français / anglais selon la langue du cursus</li>
          <li><b>Test de langue :</b> ${p.tests.join(' ou ')}</li>
          <li><b>Pièces consulaires :</b> Passeport tunisien valide, CV format Europass/Canadien et lettre de motivation</li>
          ${c.specialDocs.map(doc => `<li><b>Spécifique ${c.name} :</b> ${doc}</li>`).join('')}
        </ul>
      </div>

      <div class="card">
        <h3>Procédure de Visa & Séjour (${c.visaType.split('(')[0]})</h3>
        <p class="card-subtitle">Centre de dépôt en Tunisie : <b>${c.appointmentCenter}</b></p>
        <ol class="procedure-steps" style="margin-top: 0.75rem;">
          ${c.steps.slice(0, 5).map(step => `<li>${step}</li>`).join('')}
        </ol>
        <div class="country-info-box" style="margin-top: 0.5rem;">
          <b>Preuve de solvabilité :</b> ${c.financialProof}
        </div>
      </div>
    </div>

    <!-- Official Source & Verification Card -->
    <div class="card" style="background: var(--bg-secondary);">
      <div class="flex-between">
        <div>
          <b>Source institutionnelle de référence :</b>
          <a href="${source.url}" target="_blank" rel="noopener noreferrer" style="font-weight: 600; margin-left: 0.4rem;">
            ${source.name} ↗
          </a>
          <span class="tag" style="margin-left: 0.5rem;">${source.type}</span>
        </div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">
          Dernière vérification : <b>${BudgetService.formatDate(source.verifiedAt)}</b>
        </div>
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


// --- File: js/views/comparison.js ---
/**
 * StudyWay Tunisia - Program Comparison Matrix View
 */
function renderComparison(state) {
  const comparedIds = state.comparedIds || [];
  const profile = Storage.get("profile", null);
  const currentCurrency = BudgetService.getCurrentCurrency();

  if (comparedIds.length < 2) {
    return `
      <div class="card" style="text-align: center; padding: 3.5rem 1.5rem; max-width: 600px; margin: 2rem auto;">
        <span style="font-size: 3rem;">⚖️</span>
        <h2 style="margin: 1rem 0 0.5rem; border: none;">Comparateur de Formations</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Vous avez actuellement ${comparedIds.length} formation sélectionnée. 
          Veuillez sélectionner au moins <b>2 formations</b> (jusqu'à 4) depuis le catalogue pour afficher la grille comparative détaillée.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window.app.navigate('search')">
          Explorer le catalogue des formations
        </button>
      </div>
    `;
  }

  const comparedPrograms = comparedIds.map(id => PROGRAMS.find(p => p.id === id)).filter(Boolean);

  const rows = [
    {
      label: "Université & Ville",
      render: (p) => {
        const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
        const c = COUNTRIES[u.country];
        return `<b>${escapeHtml(u.name)}</b><br><span style="color: var(--text-muted);">${c.flag} ${u.city}, ${c.name}</span>`;
      }
    },
    {
      label: "Score de compatibilité",
      render: (p) => {
        const scoreData = ScoringService.calculateScore(p, profile);
        if (!scoreData) return `<span class="tag">Profil non renseigné</span>`;
        const cls = scoreData.isHigh ? 'badge-success' : (scoreData.isMedium ? 'badge-warning' : '');
        return `<span class="badge ${cls}" style="font-size: 0.95rem;">🎯 ${scoreData.score}%</span>`;
      }
    },
    {
      label: "Niveau & Domaine",
      render: (p) => `<b>${p.level}</b><br><span class="tag" style="margin-top: 4px;">${p.field}</span>`
    },
    {
      label: "Langue & Niveau exigé",
      render: (p) => `${CONFIG.LANGUAGE_NAMES[p.language]}<br><span class="badge badge-info" style="margin-top: 4px;">${p.languageReq} requis</span>`
    },
    {
      label: "Durée du cursus",
      render: (p) => `${p.durationYears} an(s)`
    },
    {
      label: "Frais de scolarité / an",
      render: (p) => `
        <div style="font-weight: 700; color: var(--color-primary);">${BudgetService.format(p.feePerYear, p.currency)}</div>
        <div class="input-help">${BudgetService.format(p.feePerYear, p.currency, 'TND')}</div>
      `
    },
    {
      label: "Budget annuel total",
      render: (p) => {
        const b = BudgetService.calculateProgramBudget(p);
        return `
          <div style="font-weight: 800; color: var(--color-gold); font-size: 1.05rem;">
            ${BudgetService.format(b.totalNative, b.currency)}
          </div>
          <div class="input-help">≈ ${BudgetService.format(b.totalNative, b.currency, 'TND')}</div>
        `;
      }
    },
    {
      label: "Moyenne indicative tunisienne",
      render: (p) => `<b>${p.minAverage} / 20</b><br><span class="input-help">Bac / Licence</span>`
    },
    {
      label: "Tests exigés",
      render: (p) => p.tests.map(t => `<div style="font-size: 0.85rem;">• ${escapeHtml(t)}</div>`).join('')
    },
    {
      label: "Date limite (Deadline)",
      render: (p) => {
        const days = BudgetService.getDaysRemaining(p.deadline);
        return `
          <b>${BudgetService.formatDate(p.deadline)}</b><br>
          <span class="${days <= 30 ? 'warn' : 'mu'}" style="font-size: 0.82rem;">
            ${days > 0 ? `J-${days}` : 'Session passée'}
          </span>
        `;
      }
    },
    {
      label: "Centre de visa en Tunisie",
      render: (p) => {
        const u = UNIVERSITIES.find(uni => uni.id === p.universityId);
        const c = COUNTRIES[u.country];
        return `<b>${c.appointmentCenter.split('(')[0]}</b><br><span class="input-help">${c.visaType.split('(')[0]}</span>`;
      }
    },
    {
      label: "Actions",
      render: (p) => `
        <div class="row" style="flex-direction: column; align-items: stretch; gap: 0.4rem;">
          <button class="btn btn-sm btn-primary" onclick="window.app.showProgramDetail(${p.id})">
            Fiche complète
          </button>
          <button class="btn btn-sm btn-outline" onclick="window.app.applyToProgram(${p.id})">
            Candidater
          </button>
        </div>
      `
    }
  ];

  return `
    <div class="flex-between" style="margin-bottom: 1.25rem;">
      <div>
        <h1 style="margin-bottom: 0.25rem;">Comparateur de Formations</h1>
        <p class="card-subtitle">
          Analyse comparative multi-critères : critères académiques, financiers, linguistiques et visas.
        </p>
      </div>
      <div class="row">
        <button class="btn btn-sm btn-outline" onclick="window.app.clearComparison()">
          Vider le comparateur
        </button>
        <button class="btn btn-sm btn-primary" onclick="window.app.navigate('search')">
          + Ajouter une formation
        </button>
      </div>
    </div>

    <div class="comparison-table-wrapper">
      <table class="comparison-table">
        <thead>
          <tr>
            <th>Critères</th>
            ${comparedPrograms.map(p => `
              <th>
                <div class="flex-between" style="align-items: flex-start;">
                  <span style="font-size: 1rem; font-weight: 700; color: var(--text-primary);">
                    ${escapeHtml(p.name)}
                  </span>
                  <button 
                    class="btn btn-sm btn-outline" 
                    style="padding: 2px 7px; margin-left: 0.5rem;"
                    onclick="window.app.toggleCompare(${p.id})"
                    title="Retirer cette formation"
                  >
                    ✕
                  </button>
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(row => `
            <tr>
              <td>${row.label}</td>
              ${comparedPrograms.map(p => `<td>${row.render(p)}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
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


// --- File: js/views/visa.js ---
/**
 * StudyWay Tunisia - Visa & Administrative Procedures View
 */
function renderVisa(state) {
  const selectedCountry = state.activeVisaCountry || "FR";
  const c = COUNTRIES[selectedCountry] || COUNTRIES.FR;
  const source = SOURCES.find(s => s.id === c.sourceId) || SOURCES[0];

  return `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin-bottom: 0.25rem;">Visas, Procédures Consulaires & Finances</h1>
      <p class="card-subtitle">
        Guides officiels des démarches administratives pour les étudiants et diplômés tunisiens préparant leur départ.
      </p>
    </div>

    <!-- Country Selector Tabs -->
    <div class="tabs" style="margin-bottom: 1.5rem;">
      ${Object.entries(COUNTRIES).map(([code, item]) => `
        <button 
          class="tab-btn ${selectedCountry === code ? 'active' : ''}" 
          onclick="window.app.setActiveVisaCountry('${code}')"
        >
          ${item.flag} ${item.name}
        </button>
      `).join('')}
    </div>

    <!-- Active Country Guide -->
    <div class="country-card">
      <div class="country-header">
        <div>
          <span style="font-size: 2.2rem; margin-right: 0.5rem;">${c.flag}</span>
          <span style="font-size: 1.6rem; font-weight: 700; color: var(--color-primary);">${c.name}</span>
          <div class="card-subtitle" style="margin-top: 0.25rem;">
            Type de visa : <b>${c.visaType}</b>
          </div>
        </div>
        <div style="text-align: right;">
          <span class="tag" style="font-size: 0.85rem; padding: 0.3rem 0.8rem;">
            Dépôt : <b>${c.appointmentCenter}</b>
          </span>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-3" style="margin: 1.25rem 0;">
        <div class="card" style="background: var(--bg-secondary);">
          <span class="input-help">Coût de vie mensuel moyen</span>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-top: 0.25rem;">
            ≈ ${BudgetService.format(c.livingCostPerMonth, c.currency)} / mois
          </div>
          <div class="input-help">Environ ${BudgetService.format(c.livingCostPerMonth, c.currency, 'TND')}</div>
        </div>

        <div class="card" style="background: var(--bg-secondary);">
          <span class="input-help">Frais consulaires & dossier</span>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-top: 0.25rem;">
            ${BudgetService.format(c.visaFee, c.currency)}
          </div>
          <div class="input-help">Frais légaux de visa d'études</div>
        </div>

        <div class="card" style="background: var(--bg-secondary);">
          <span class="input-help">Droit au travail étudiant</span>
          <div style="font-size: 0.95rem; font-weight: 600; color: var(--color-primary); margin-top: 0.25rem;">
            ${c.workRights}
          </div>
        </div>
      </div>

      <!-- Step by Step Procedure -->
      <h3>Procédure officielle étape par étape</h3>
      <ol class="procedure-steps">
        ${c.steps.map(step => `<li>${step}</li>`).join('')}
      </ol>

      <!-- Financial Requirements & Blocked Accounts -->
      <div class="card" style="margin: 1.5rem 0; border-left: 4px solid var(--color-gold);">
        <h3 style="color: var(--color-gold); margin-bottom: 0.5rem;">
          💰 Justificatifs financiers & Compte bloqué (Obligation consulaire)
        </h3>
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6;">
          ${c.financialProof}
        </p>
        <div class="alert alert-warning" style="margin-top: 0.75rem; margin-bottom: 0;">
          <span>ℹ️</span>
          <div>
            <b>Réglementation BCT (Banque Centrale de Tunisie) :</b> 
            Les étudiants acceptés dans un établissement d'enseignement supérieur étranger agréé peuvent bénéficier du transfert d'allocations pour études à l'étranger. Renseignez-vous auprès de votre banque pour l'ouverture du dossier de transfert.
          </div>
        </div>
      </div>

      <!-- Scholarships & Special Docs -->
      <div class="grid grid-2" style="margin-top: 1.5rem;">
        <div class="card">
          <h4>Bourses & Aides accessibles</h4>
          <p style="font-size: 0.9rem; color: var(--text-secondary);">
            ${c.scholarships}
          </p>
        </div>

        <div class="card">
          <h4>Documents spécifiques exigés</h4>
          <ul style="padding-left: 1.25rem; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.6;">
            ${c.specialDocs.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Official Source Reference -->
      <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
        <div style="font-size: 0.85rem; color: var(--text-muted);">
          Portail officiel : 
          <a href="${source.url}" target="_blank" rel="noopener noreferrer" style="font-weight: 600;">
            ${source.name} (${source.type}) ↗
          </a>
        </div>
        <div style="font-size: 0.82rem; color: var(--text-muted);">
          Dernière vérification de conformité : <b>${BudgetService.formatDate(source.verifiedAt)}</b>
        </div>
      </div>
    </div>
  `;
}


// --- File: js/views/tests.js ---
/**
 * StudyWay Tunisia - Language Tests & Certification Centers View
 */
function renderTests() {
  return `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin-bottom: 0.25rem;">Tests de Langues & Examens d'Aptitude</h1>
      <p class="card-subtitle">
        Certifications acceptées par les universités internationales, centres d'examen agréés en Tunisie et tarifs indicatifs en Dinars Tunisiens (TND).
      </p>
    </div>

    <!-- Overview Cards Grid -->
    <div class="grid grid-3" style="margin-bottom: 2rem;">
      <div class="card" style="border-top: 4px solid var(--color-primary);">
        <div class="badge badge-info" style="margin-bottom: 0.5rem;">Français 🇫🇷 🇨🇦 🇧🇪</div>
        <h3 style="font-size: 1.1rem;">TCF, DELF & TEF</h3>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">
          Indispensables pour Campus France Tunisie et les universités québécoises. Sessions régulières à l'Institut Français de Tunisie (Tunis, Sousse, Sfax).
        </p>
      </div>

      <div class="card" style="border-top: 4px solid var(--brand-gold);">
        <div class="badge badge-info" style="margin-bottom: 0.5rem;">Anglais 🇬🇧 🇺🇸 🇨🇦 🇩🇪 🇮🇹</div>
        <h3 style="font-size: 1.1rem;">IELTS Academic & TOEFL iBT</h3>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">
          Requis pour tous les cursus 100% en anglais. Examens organisés par le British Council (Berges du Lac) et Amideast (Cité El Khadra).
        </p>
      </div>

      <div class="card" style="border-top: 4px solid #b45309;">
        <div class="badge badge-warning" style="margin-bottom: 0.5rem;">Allemand 🇩🇪 🇦🇹</div>
        <h3 style="font-size: 1.1rem;">TestDaF & Goethe-Zertifikat</h3>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">
          Exigés pour les universités allemandes germanophones (C1/TDN 4). Préparation et sessions officielles au Goethe-Institut Tunis (Lafayette).
        </p>
      </div>
    </div>

    <!-- Tests Detailed Table -->
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th style="min-width: 170px;">Examen / Test</th>
            <th>Langue & Validité</th>
            <th style="min-width: 200px;">Centres de passation en Tunisie</th>
            <th>Niveau requis usuel</th>
            <th style="min-width: 130px;">Tarif indicatif</th>
            <th>Lien d'inscription</th>
          </tr>
        </thead>
        <tbody>
          ${TESTS.map(t => `
            <tr>
              <td>
                <b style="color: var(--color-primary);">${escapeHtml(t.name)}</b>
                <div class="input-help" style="margin-top: 3px;">
                  Destinations : ${t.targetCountries.join(', ')}
                </div>
              </td>
              <td>
                <span class="tag">${t.category}</span>
                <div class="input-help">Validité : <b>${t.validity}</b></div>
              </td>
              <td>
                <b>${escapeHtml(t.centersTunisia)}</b>
                <div class="input-help" style="color: var(--color-gold);">${escapeHtml(t.bookingAdvice)}</div>
              </td>
              <td>
                <span class="badge badge-info">${t.requiredLevel}</span>
              </td>
              <td>
                <b style="color: var(--color-primary);">${t.approxCostTnd}</b>
              </td>
              <td>
                <a href="${t.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
                  S'inscrire ↗
                </a>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- Advice Banner -->
    <div class="card" style="margin-top: 2rem; background: var(--bg-secondary); border-left: 4px solid var(--color-primary);">
      <h3 style="margin-bottom: 0.4rem;">💡 Conseils pratiques pour les candidats tunisiens</h3>
      <ul style="padding-left: 1.25rem; font-size: 0.92rem; color: var(--text-secondary); line-height: 1.7;">
        <li><b>Anticipation :</b> Inscrivez-vous au moins 2 à 3 mois avant la date limite de votre premier dossier pour anticiper les délais de correction et l'envoi de l'attestation papier.</li>
        <li><b>Équivalences :</b> Le DELF B2 est valable à vie, alors que le TCF a une validité de 2 ans. Si vous préparez votre projet sur plusieurs années, le DELF peut être plus avantageux.</li>
        <li><b>Préparation :</b> Utilisez les plateformes gratuites de préparation comme TV5Monde, RFI Savoirs (pour le TCF) et Road to IELTS (British Council).</li>
      </ul>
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


// --- File: js/views/guide.js ---
/**
 * StudyWay Tunisia - Student Guide, Timeline, FAQ & Glossary View
 */
function renderGuide() {
  return `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin-bottom: 0.25rem;">Guide Complet de l'Étudiant Tunisien</h1>
      <p class="card-subtitle">
        Calendrier type, questions fréquentes, formalités d'authentification des diplômes et lexique administratif.
      </p>
    </div>

    <!-- Timeline / Roadmap Section -->
    <h2>Calendrier chronologique type (18 mois avant la rentrée)</h2>
    <div class="grid grid-3" style="margin-bottom: 2.5rem;">
      ${ROADMAP.map((step) => `
        <div class="card step-card card-hover">
          <div class="step-number">ÉTAPE ${step.step} · ${step.timeframe}</div>
          <h3 class="card-title" style="font-size: 1.1rem;">${step.title}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem;">${step.description}</p>
          <div class="country-info-box" style="margin: 0; font-size: 0.82rem;">
            <b>Recommandation :</b> ${step.tips}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Legalization Circuit in Tunisia Box -->
    <div class="card" style="margin-bottom: 2.5rem; background: var(--bg-secondary); border-left: 4px solid var(--color-primary);">
      <h3 style="margin-bottom: 0.5rem;">📜 Circuit de légalisation des diplômes en Tunisie</h3>
      <p class="card-subtitle">
        Avant de déposer votre dossier consulaire ou votre inscription universitaire, vos diplômes et relevés de notes tunisiens doivent suivre la chaîne d'authentification légale :
      </p>
      <div class="grid grid-4" style="margin-top: 1rem;">
        <div class="card">
          <div class="tag">1. Municipalité (Baladiya)</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Copies certifiées conformes aux originaux de vos diplômes et relevés.</p>
        </div>
        <div class="card">
          <div class="tag">2. Ministère Tutelle</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Direction des examens (Bac) ou Ministère de l'Enseignement Supérieur (Avenue de France, Tunis).</p>
        </div>
        <div class="card">
          <div class="tag">3. Affaires Étrangères</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Service de légalisation du Ministère des Affaires Étrangères (Le Belvédère, Tunis).</p>
        </div>
        <div class="card">
          <div class="tag">4. Traduction assermentée</div>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Traducteur assermenté inscrit près les tribunaux tunisiens (français, anglais, allemand ou italien).</p>
        </div>
      </div>
    </div>

    <!-- Interactive FAQ Section -->
    <h2>Questions fréquentes (FAQ)</h2>
    <div style="margin-bottom: 2.5rem;">
      ${FAQ_ITEMS.map((item, index) => `
        <details class="faq-details" ${index === 0 ? 'open' : ''}>
          <summary class="faq-summary">
            <span>${item.q}</span>
            <span style="color: var(--text-muted); font-size: 1.1rem;">▾</span>
          </summary>
          <div class="faq-content">
            ${item.a}
          </div>
        </details>
      `).join('')}
    </div>

    <!-- Administrative Glossary Section -->
    <h2>Glossaire des termes administratifs</h2>
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th style="min-width: 180px;">Terme / Acronyme</th>
            <th style="min-width: 110px;">Pays / Contexte</th>
            <th>Définition & Rôle pour le candidat tunisien</th>
          </tr>
        </thead>
        <tbody>
          ${GLOSSARY.map((g) => `
            <tr>
              <td><b style="color: var(--color-primary);">${g.term}</b></td>
              <td><span class="tag">${g.country}</span></td>
              <td style="font-size: 0.92rem; color: var(--text-secondary);">${g.definition}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}


// --- File: js/views/dashboard.js ---
/**
 * StudyWay Tunisia - Student Dashboard View (Profile, Tracker, Checklist & Budget)
 */
function renderDashboard(state) {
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
              <span>${c.flag} ${c.name}</span>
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
              <span class="flag-pill">${c.flag} ${c.name}</span>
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
                  <div class="card-subtitle">${c.flag} ${escapeHtml(u.name)} (${u.city})</div>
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
                  <div class="card-subtitle">${c.flag} ${escapeHtml(u.name)} (${u.city})</div>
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
          <h4>${c.flag} Pièces Spécifiques pour ${c.name} (${c.visaType.split('(')[0]})</h4>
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


// --- File: js/views/admin.js ---
/**
 * StudyWay Tunisia - Admin Dashboard & Sources Verification View
 */
function renderAdmin(state) {
  const user = state.user;
  if (!user || user.role !== "admin") {
    return `
      <div class="card" style="text-align: center; padding: 3rem 1.5rem; max-width: 500px; margin: 2rem auto;">
        <h2>Accès Restreint</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Cette section est réservée aux administrateurs de la plateforme StudyWay Tunisie.
        </p>
        <button class="btn btn-primary" onclick="window.app.navigate('auth')">Connexion Administrateur</button>
      </div>
    `;
  }

  const users = Auth.apiMode ? Storage.get("api_users", {}) : Storage.get("users", {});
  const userCount = Object.keys(users).length;
  const verifiedMap = Storage.get("verified_sources", {}) || {};
  const urgentDeadlines = PROGRAMS.filter(p => {
    const days = BudgetService.getDaysRemaining(p.deadline);
    return days > 0 && days <= 90;
  });

  return `
    <div class="flex-between" style="margin-bottom: 1.5rem;">
      <div>
        <h1 style="margin-bottom: 0.25rem;">Espace d'Administration</h1>
        <p class="card-subtitle">
          Supervision des données officielles, traçabilité des sources gouvernementales et métriques globales.
        </p>
      </div>
      <div class="tag" style="background: var(--color-gold-light); color: var(--color-gold); font-weight: 700;">
        🛡️ Rôle : Administrateur Système
      </div>
    </div>

    <!-- Metrics Grid -->
    <div class="grid grid-3" style="margin-bottom: 2rem;">
      <div class="stat-card">
        <div class="stat-value">${userCount}</div>
        <div class="stat-label">Comptes utilisateurs inscrits</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${PROGRAMS.length}</div>
        <div class="stat-label">Formations actives au catalogue</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${UNIVERSITIES.length}</div>
        <div class="stat-label">Universités référencées</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${Object.keys(COUNTRIES).length}</div>
        <div class="stat-label">Pays partenaires (FR, DE, IT, CA, BE)</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" style="color: var(--color-primary);">${SOURCES.length}</div>
        <div class="stat-label">Portails officiels sous surveillance</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" style="color: var(--color-danger);">${urgentDeadlines.length}</div>
        <div class="stat-label">Deadlines proches (&lt; 90 jours)</div>
      </div>
    </div>

    <!-- Official Sources Audit Table -->
    <div class="card" style="margin-bottom: 2rem;">
      <div class="card-header">
        <div>
          <h3 class="card-title">Sources Officielles & Traçabilité Consulaire</h3>
          <p class="card-subtitle">
            Chaque information légale, financière ou visa doit être liée à un portail officiel vérifié régulièrement.
          </p>
        </div>
      </div>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Source & Organisme</th>
              <th>Type d'institution</th>
              <th>Dernière vérification</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${SOURCES.map(source => {
              const lastCheck = verifiedMap[source.id] || source.verifiedAt;
              const isRecent = lastCheck && (new Date() - new Date(lastCheck)) < 1000 * 60 * 60 * 24 * 60; // 60 days

              return `
                <tr>
                  <td>
                    <b style="color: var(--color-primary);">${escapeHtml(source.name)}</b>
                    <div class="input-help">
                      <a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.url} ↗</a>
                    </div>
                  </td>
                  <td><span class="tag">${source.type}</span></td>
                  <td>
                    <b>${BudgetService.formatDate(lastCheck)}</b>
                  </td>
                  <td>
                    <span class="badge ${isRecent ? 'badge-success' : 'badge-warning'}">
                      ${isRecent ? '✓ Conforme & à jour' : '⚠️ Vérification requise'}
                    </span>
                  </td>
                  <td>
                    <button 
                      class="btn btn-sm btn-outline" 
                      onclick="window.app.verifySource('${source.id}')"
                    >
                      Valider aujourd'hui
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Registered Accounts Overview -->
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Comptes Utilisateurs Récents</h3>
          <p class="card-subtitle">Utilisateurs enregistrés dans le navigateur local (Prototype)</p>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Nom complet</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Date de création</th>
            </tr>
          </thead>
          <tbody>
            ${Object.values(users).map(u => `
              <tr>
                <td><b>${escapeHtml(u.name)}</b></td>
                <td>${escapeHtml(u.email)}</td>
                <td><span class="tag">${u.role}</span></td>
                <td>${u.createdAt ? BudgetService.formatDate(u.createdAt) : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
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


// --- File: js/views/advisor.js ---
/**
 * StudyWay Tunisia - Conseiller IA (plan d'orientation personnalisé)
 * Présélection locale (scoring) + analyse Grok via /api/chat (mode "advisor").
 */





function advEsc(s) {
  return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function advUni(p) { return UNIVERSITIES.find(u => u.id === p.universityId) || {}; }
function advTop(profile, n) {
  return PROGRAMS.map(p => ({ p, s: Math.round(ScoringService.calculateScore(p, profile).score) }))
    .sort((a, b) => b.s - a.s).slice(0, n);
}
function renderAdvisor() {
  const pr = Storage.get("profile", {}) || {};
  const has = pr.level || pr.average;
  return `
    <div style="margin-bottom:1.5rem;">
      <h1 style="margin-bottom:.25rem;">Conseiller IA</h1>
      <p class="card-subtitle">Un plan d'orientation personnalisé à partir de votre profil : formations adaptées, points faibles, budget et prochaines étapes.</p>
    </div>
    <div class="card" style="padding:1.25rem;margin-bottom:1rem;">
      <h3 style="margin-top:0;">Votre profil</h3>
      ${has ? `<p>Diplôme : <b>${advEsc(pr.diploma || "—")}</b> · Moyenne : <b>${advEsc(pr.average || "—")}/20</b> · Niveau visé : <b>${advEsc(pr.level || "—")}</b> · Domaine : <b>${advEsc(pr.field || "—")}</b> · Budget : <b>${advEsc(pr.budgetEur || "—")} €/an</b></p>
        <button class="btn btn-sm btn-outline" onclick="window.app.navigate('dash')">Modifier mon profil</button>`
        : `<p>Votre profil est vide. Complétez-le pour obtenir un plan pertinent.</p><button class="btn btn-primary" onclick="window.app.navigate('dash')">Compléter mon profil</button>`}
      <h3>Votre question ou votre projet (facultatif)</h3>
      <textarea id="adv-q" rows="3" maxlength="500" style="width:100%;padding:.6rem;border-radius:8px;border:1px solid var(--border-color,#cbd5e1);" placeholder="Ex : je veux faire un master en IA, j'ai un budget limité, quel pays choisir ?"></textarea>
      <div style="margin-top:.75rem;"><button class="btn btn-primary" onclick="window.runAdvisor()">Obtenir mon plan</button></div>
    </div>
    <div id="adv-out"></div>`;
}

window.runAdvisor = async function () {
  const pr = Storage.get("profile", {}) || {};
  const out = document.getElementById("adv-out");
  if (!out) return;
  const q = (document.getElementById("adv-q")?.value || "").slice(0, 500);
  const top = advTop(pr, 5);
  out.innerHTML = `<div class="card" style="padding:1.25rem;margin-bottom:1rem;"><h3 style="margin-top:0;">Présélection automatique</h3>
    ${top.map(({ p, s }) => `<div style="padding:.5rem 0;border-bottom:1px solid var(--border-color,#e2e8f0);">
      <b>${advEsc(p.name)}</b> — ${advEsc(advUni(p).name)} (${advEsc(COUNTRIES[advUni(p).country]?.name || "")})
      <span style="float:right;font-weight:700;">${s}%</span><br>
      <small>Deadline ${advEsc(p.deadline)} · ${advEsc(p.feePerYear)} ${advEsc(p.currency || "EUR")}/an</small>
      <button class="btn btn-sm btn-outline" style="margin-left:.5rem;" onclick="window.app.showProgramDetail(${p.id})">Voir</button></div>`).join("")}
    <p style="font-size:.8rem;margin-bottom:0;">Score indicatif, sans garantie d'admission.</p></div>
    <div class="card" id="adv-ai" style="padding:1.25rem;">⏳ Analyse IA en cours…</div>`;
  const ai = document.getElementById("adv-ai");
  const ctx = Object.values(COUNTRIES).map(c =>
    `${c.name}${c.needsVerification ? " [NON CONFIRMÉ]" : ""} | ressources: ${c.financialProof} | travail: ${c.workRights} | bourses: ${c.scholarships}`).join("\n")
    + "\nFORMATIONS PRÉSÉLECTIONNÉES:\n"
    + top.map(({ p, s }) => `${p.name} | ${advUni(p).name} | score ${s}% | frais ${p.feePerYear} ${p.currency} | deadline ${p.deadline} | langue ${p.language} ${p.languageReq} | moyenne min ${p.minAverage}`).join("\n");
  try {
    const r = await fetch("/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "advisor", context: ctx,
        messages: [{ role: "user", content: "Profil de l'étudiant : " + JSON.stringify(pr) + "\nQuestion : " + (q || "Établis mon plan d'orientation.") }] })
    });
    if (!r.ok) throw new Error("http " + r.status);
    const d = await r.json();
    ai.innerHTML = `<h3 style="margin-top:0;">Plan du Conseiller IA</h3>` +
      advEsc(d.reply).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  } catch (e) {
    ai.innerHTML = `<b>Analyse IA indisponible.</b> Lancez <code>node server.js</code> avec une clé dans <code>.env</code> (voir .env.example). La présélection automatique ci-dessus reste valable.`;
  }
};


// --- File: js/views/auth.js ---
/**
 * StudyWay Tunisia - Login / Sign-up page (sliding panel interface)
 */
function renderAuth(state) {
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
        <span class="sa-fl sa-fl-1">🇫🇷</span><span class="sa-fl sa-fl-2">🇩🇪</span>
        <span class="sa-fl sa-fl-3">🇨🇦</span><span class="sa-fl sa-fl-4">🇮🇹</span>
        <span class="sa-fl sa-fl-5">🇧🇪</span><span class="sa-fl sa-fl-6">🎓</span>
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


// --- File: js/app.js ---
/**
 * StudyWay Tunisia - Main Application Controller & Router
 */







// Views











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


})();
