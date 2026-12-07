/**
 * StudyWay Tunisia - Country Profiles & Administrative Procedures
 */
export const COUNTRIES = {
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
