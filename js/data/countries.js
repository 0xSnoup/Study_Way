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
      "livingCostPerMonth": 1131,
      "visaFee": 254,
      "campusFranceFee": 0,
      "insuranceAnnual": 650,
      "flightRoundTrip": 300,
      "sourceId": "s_nl",
      "visaType": "Permis de séjour d'études (MVV + VVR) via l'établissement sponsor IND",
      "appointmentCenter": "Ambassade des Pays-Bas à Tunis",
      "steps": [
          "Obtenir l'admission dans une université reconnue (sponsor IND) via Studielink.",
          "Transférer les frais de scolarité et la norme de vie IND (13 569 €) sur le compte séquestre de l'université.",
          "L'établissement dépose la demande MVV/permis pour vous et paie les frais IND (254 €).",
          "Retirer le visa MVV à l'ambassade puis la carte de séjour à l'arrivée aux Pays-Bas."
      ],
      "financialProof": "1 130,77 € / mois selon la norme officielle IND (13 569,24 € pour 12 mois), en plus des frais de scolarité annuels (généralement versés sur le compte de l'université qui restitue l'allocation mensuellement).",
      "workRights": "Autorisé à travailler jusqu'à 16 heures/semaine pendant l'année universitaire (ou à temps plein en juin-août) avec permis TWV demandé par l'employeur.",
      "scholarships": "NL Scholarship (ex-Holland Scholarship), bourses Justus & Louise van Effen (TU Delft), Amsterdam Merit Scholarship (UvA).",
      "teachingLanguage": "Anglais (IELTS 6.5+ / TOEFL 90+ pour la grande majorité des cursus internationaux) ou néerlandais.",
      "specialDocs": [
          "Lettre d'admission officielle (Studielink / université)",
          "Passeport valide",
          "Diplômes et relevés traduits et apostillés/légalisés (circuit du Belvédère)",
          "Preuve de dépôt des fonds (scolarité + norme IND 13 569 €)",
          "Assurance santé étudiante internationale"
      ],
      "estimated": false,
      "needsVerification": false
  },
  GB: {
      "code": "GB",
      "name": "Royaume-Uni",
      "flag": "🇬🇧",
      "currency": "GBP",
      "livingCostPerMonth": 1203,
      "visaFee": 558,
      "campusFranceFee": 0,
      "insuranceAnnual": 776,
      "flightRoundTrip": 280,
      "sourceId": "s_gb",
      "visaType": "Student Visa (eVisa / Points-Based System)",
      "appointmentCenter": "TLScontact Tunis (UK Visas and Immigration)",
      "steps": [
          "Candidater via UCAS (Licence) ou directement auprès de l'université (Master) et recevoir l'offre.",
          "Obtenir le CAS (Confirmation of Acceptance for Studies) après versement de l'acompte.",
          "Détenir les fonds requis (scolarité 1ère année + frais de vie) pendant 28 jours consécutifs.",
          "Soumettre la demande en ligne (frais 558 £ + IHS 776 £/an) et effectuer la biométrie à Tunis."
      ],
      "financialProof": "1 570 £ / mois à Londres (14 130 £ pour 9 mois) ou 1 203 £ / mois hors Londres (10 827 £ pour 9 mois), plus le reste des frais de scolarité de la 1ère année, bloqués depuis au moins 28 jours consécutifs sur un relevé datant de moins de 31 jours.",
      "workRights": "Autorisé à travailler jusqu'à 20 heures/semaine pendant les trimestres académiques et à temps plein pendant les vacances (cursus universitaire temps plein).",
      "scholarships": "Bourses Chevening (Master entièrement financé), bourses d'excellence des universités britanniques, GREAT Scholarships.",
      "teachingLanguage": "Anglais (IELTS Academic UKVI / TOEFL / PTE selon le niveau exigé par le CAS).",
      "specialDocs": [
          "Numéro CAS (Confirmation of Acceptance for Studies) délivré par l'université",
          "Relevés bancaires prouvant la règle des 28 jours consécutifs",
          "Test d'anglais approuvé UKVI (IELTS UKVI) si requis par le sponsor",
          "Paiement de l'Immigration Health Surcharge (IHS : 776 £/an)",
          "Passeport valide et traductions certifiées des diplômes"
      ],
      "estimated": false,
      "needsVerification": false
  },
  ES: {
      "code": "ES",
      "name": "Espagne",
      "flag": "🇪🇸",
      "currency": "EUR",
      "livingCostPerMonth": 800,
      "visaFee": 90,
      "campusFranceFee": 0,
      "insuranceAnnual": 450,
      "flightRoundTrip": 240,
      "sourceId": "s_es",
      "visaType": "Visa national d'études (Estancia por Estudios)",
      "appointmentCenter": "Consulat d'Espagne à Tunis / BLS International",
      "steps": [
          "Obtenir l'homologation ou la crédential UNEDassis (pour la Licence) et la lettre d'admission.",
          "Régler l'inscription universitaire et souscrire une assurance médicale privée complète sans franchise.",
          "Justifier les ressources mensuelles (100% IPREM : 600 €/mois = 7 200 €/an) + scolarité.",
          "Déposer la demande de visa à Tunis puis obtenir la carte TIE dans les 30 jours suivant l'arrivée."
      ],
      "financialProof": "100% de l'indicateur IPREM : 600 € / mois minimum (7 200 € pour 12 mois) pour les frais de vie, en plus de la preuve de paiement des frais de scolarité (ou prise en charge notariale/apostillée des parents).",
      "workRights": "Le visa d'études autorise automatiquement à travailler jusqu'à 30 heures/semaine (sous réserve de compatibilité avec les horaires de cours).",
      "scholarships": "Bourses MAEC-AECID, Fondation Carolina, bourses d'exonération partielles des communautés autonomes.",
      "teachingLanguage": "Espagnol (DELE B2 / SIELE) ou Anglais pour les cursus internationaux (IELTS 6.0+).",
      "specialDocs": [
          "Lettre d'admission et preuve de paiement de la scolarité",
          "Extrait de casier judiciaire (B3) apostillé et traduit en espagnol",
          "Certificat médical apostillé selon le règlement sanitaire international",
          "Assurance santé privée sans carence ni ticket modérateur",
          "Preuve de ressources (IPREM 7 200 €/an) et justificatif de logement"
      ],
      "estimated": false,
      "needsVerification": false
  },
  CH: {
      "code": "CH",
      "name": "Suisse",
      "flag": "🇨🇭",
      "currency": "CHF",
      "livingCostPerMonth": 1850,
      "visaFee": 88,
      "campusFranceFee": 0,
      "insuranceAnnual": 1400,
      "flightRoundTrip": 320,
      "sourceId": "s_ch",
      "visaType": "Visa national D pour études & Permis B cantonal",
      "appointmentCenter": "Ambassade de Suisse à Tunis",
      "steps": [
          "Déposer la candidature auprès de l'université (ETH, EPFL, UNIL, UNIGE...) et vérifier les prérequis sur swissuniversities.",
          "Obtenir l'attestation d'admission officielle.",
          "Constituer le dossier de visa D à l'Ambassade de Suisse à Tunis avec preuve de solvabilité (21 000–24 000 CHF).",
          "À l'arrivée en Suisse : s'annoncer au contrôle des habitants et obtenir le permis de séjour B."
      ],
      "financialProof": "Au moins 21 000 CHF / an (Zurich / ETH) à 24 000 CHF / an (Vaud / EPFL, ~2 000 CHF/mois) sur un compte bancaire reconnu par le canton ou via une déclaration de garantie en Suisse.",
      "workRights": "Autorisé à travailler jusqu'à 15 heures/semaine pendant les semestres (souvent après 6 mois de séjour selon le canton) et à temps plein pendant les vacances.",
      "scholarships": "Bourses d'excellence de la Confédération suisse (ESKAS), bourses Excellence ETH Zurich (ESOP), bourses d'excellence Master EPFL.",
      "teachingLanguage": "Français (Suisse romande : B2/C1), Allemand (Zurich/Bâle : C1) ou Anglais (nombreux Masters à ETH/EPFL).",
      "specialDocs": [
          "Attestation d'admission définitive de la haute école suisse",
          "Attestation bancaire prouvant 21 000 à 24 000 CHF disponibles",
          "Curriculum vitae et lettre de motivation détaillant le projet d'études et de retour",
          "Engagement écrit de quitter la Suisse à l'issue des études",
          "Diplômes traduits et légalisés"
      ],
      "estimated": false,
      "needsVerification": false
  },
  TR: {
      "code": "TR",
      "name": "Turquie",
      "flag": "🇹🇷",
      "currency": "EUR",
      "livingCostPerMonth": 500,
      "visaFee": 60,
      "campusFranceFee": 0,
      "insuranceAnnual": 220,
      "flightRoundTrip": 200,
      "sourceId": "s_tr",
      "visaType": "Visa d'études & Permis de séjour étudiant (İkamet)",
      "appointmentCenter": "Ambassade de Turquie à Tunis / Gateway International",
      "steps": [
          "Candidater via Türkiye Bursları (janvier-février) ou directement via l'examen TR-YÖS / dossier.",
          "Recevoir la lettre d'acceptation officielle de l'université turque.",
          "Déposer la demande de visa étudiant à Tunis (exempté de frais si boursier Türkiye Bursları).",
          "Dans les 30 jours suivant l'arrivée : demander le permis de séjour étudiant (Öğrenci İkamet)."
      ],
      "financialProof": "Pour les autofinancés : relevé bancaire ou prise en charge couvrant la scolarité et ~450–600 €/mois. Aucune preuve financière personnelle exigée pour les lauréats Türkiye Bursları.",
      "workRights": "Les étudiants en Master/Doctorat peuvent travailler avec permis ; en Licence, autorisation possible après la 1ère année (max ~24h/semaine selon réglementation).",
      "scholarships": "Türkiye Bursları (couverture complète : scolarité, logement, allocation mensuelle, assurance santé, billet A/R et 1 an de turc TÖMER gratuit).",
      "teachingLanguage": "Anglais (IELTS/TOEFL dans les universités techniques comme METU/ITU) ou Turc (TÖMER C1).",
      "specialDocs": [
          "Lettre d'acceptation officielle ou attestation de bourse Türkiye Bursları",
          "Passeport valide et photos biométriques",
          "Baccalauréat et relevés traduits, apostillés/légalisés (circuit Belvédère)",
          "Assurance maladie valide en Turquie"
      ],
      "estimated": false,
      "needsVerification": false
  },
  RO: {
      "code": "RO",
      "name": "Roumanie",
      "flag": "🇷🇴",
      "currency": "EUR",
      "livingCostPerMonth": 500,
      "visaFee": 120,
      "campusFranceFee": 0,
      "insuranceAnnual": 180,
      "flightRoundTrip": 260,
      "sourceId": "s_ro",
      "visaType": "Visa long séjour pour études (Type D/SD)",
      "appointmentCenter": "Ambassade de Roumanie à Tunis",
      "steps": [
          "Déposer le dossier à l'université roumaine pour obtenir la Lettre d'Acceptation du Ministère de l'Éducation.",
          "Régler la première tranche/année des frais de scolarité exigée par l'université.",
          "Déposer la demande de visa D/SD à l'Ambassade de Roumanie à Tunis.",
          "À l'arrivée : obtenir le permis de séjour auprès de l'Inspection Générale de l'Immigration (IGI)."
      ],
      "financialProof": "Preuve de paiement de la scolarité pour 1 an + preuve de ressources pour les frais de subsistance (généralement ~2 500 à 6 000 € selon le cursus) ou lettre de bourse du gouvernement roumain.",
      "workRights": "Autorisé à travailler jusqu'à 4 heures/jour (20h/semaine) sans permis de travail supplémentaire pendant les études.",
      "scholarships": "Bourses du gouvernement roumain (MAE Romania — exonération de frais, logement et allocation mensuelle, hors médecine/pharmacie).",
      "teachingLanguage": "Français, Anglais (très prisé en Médecine/Dentaire/Pharmacie) ou Roumain (année préparatoire).",
      "specialDocs": [
          "Lettre d'acceptation du Ministère roumain de l'Éducation + reçu de paiement de scolarité",
          "Extrait B3 apostillé et traduit, certificat médical",
          "Diplômes du Baccalauréat et relevés légalisés et apostillés",
          "Preuve d'hébergement et assurance santé"
      ],
      "estimated": false,
      "needsVerification": false
  },
  PL: {
      "code": "PL",
      "name": "Pologne",
      "flag": "🇵🇱",
      "currency": "EUR",
      "livingCostPerMonth": 650,
      "visaFee": 80,
      "campusFranceFee": 0,
      "insuranceAnnual": 250,
      "flightRoundTrip": 240,
      "sourceId": "s_pl",
      "visaType": "Visa national D (études) & Karta Pobytu",
      "appointmentCenter": "Ambassade de Pologne à Tunis",
      "steps": [
          "Postuler en ligne sur le portail de l'université polonaise et obtenir la lettre d'admission.",
          "Payer les frais de scolarité du 1er semestre ou de la 1ère année.",
          "Prendre rendez-vous via e-Konsulat à l'Ambassade de Pologne à Tunis pour le visa national D.",
          "À l'arrivée : demander la carte de séjour temporaire (Karta Pobytu) via le portail MOS."
      ],
      "financialProof": "Minimum légal de ~776–1 010 PLN/mois + loyer mensuel (en pratique ~4 000 à 6 000 € disponibles sur compte bancaire) + preuve de paiement de la scolarité.",
      "workRights": "Les étudiants inscrits en cursus temps plein avec visa D ou Karta Pobytu peuvent travailler sans permis de travail supplémentaire.",
      "scholarships": "Bourses NAWA (Banach / Stefan Banach, Anders) et bourses de mérite des universités techniques.",
      "teachingLanguage": "Anglais (IELTS 6.0+ pour cursus anglophones) ou Polonais.",
      "specialDocs": [
          "Certificat d'admission officiel et reçu de paiement des frais de scolarité",
          "Preuve d'hébergement en Pologne (résidence universitaire ou bail)",
          "Relevé bancaire personnel ou prise en charge certifiée",
          "Assurance santé voyage couvrant au moins 30 000 €",
          "Diplôme du Baccalauréat apostillé avec reconnaissance (Kuratorium / NAWA si demandé)"
      ],
      "estimated": false,
      "needsVerification": false
  },
  PT: {
      "code": "PT",
      "name": "Portugal",
      "flag": "🇵🇹",
      "currency": "EUR",
      "livingCostPerMonth": 780,
      "visaFee": 90,
      "campusFranceFee": 0,
      "insuranceAnnual": 200,
      "flightRoundTrip": 250,
      "sourceId": "s_pt",
      "visaType": "Visa de résidence pour études (D4) & Titre AIMA",
      "appointmentCenter": "Ambassade du Portugal à Tunis / VFS Global",
      "steps": [
          "Candidater via le Statut d'Étudiant International de l'université portugaise.",
          "Obtenir la déclaration d'admission et verser l'acompte d'inscription.",
          "Déposer la demande de visa D4 avec justificatif de ressources (100% du salaire minimum).",
          "Convertir le visa en titre de séjour auprès de l'AIMA après l'arrivée au Portugal."
      ],
      "financialProof": "100% du salaire minimum portugais : environ 920 € / mois (11 040 € / an) sur compte bancaire ou prise en charge notariale, réduit si logement universitaire prépayé.",
      "workRights": "Autorisé à travailler à temps partiel ou temps plein compatible avec les études après obtention du titre de séjour AIMA.",
      "scholarships": "Bourses de mérite des universités portugaises, bourses Gulbenkian / FCT (Doctorat).",
      "teachingLanguage": "Anglais (nombreux Masters en informatique/gestion) ou Portugais.",
      "specialDocs": [
          "Déclaration d'admission de l'établissement d'enseignement supérieur",
          "Extrait de casier judiciaire (B3) apostillé",
          "Preuve de moyens de subsistance (~11 040 €/an)",
          "Justification d'hébergement et assurance maladie"
      ],
      "estimated": false,
      "needsVerification": false
  },
  HU: {
      "code": "HU",
      "name": "Hongrie",
      "flag": "🇭🇺",
      "currency": "EUR",
      "livingCostPerMonth": 580,
      "visaFee": 110,
      "campusFranceFee": 0,
      "insuranceAnnual": 280,
      "flightRoundTrip": 240,
      "sourceId": "s_hu",
      "visaType": "Visa D pour retrait du permis de séjour d'études",
      "appointmentCenter": "Ambassade de Hongrie à Tunis",
      "steps": [
          "Candidater au programme Stipendium Hungaricum (via MESRS Tunisie + Tempus) ou en admission directe.",
          "Passer l'entretien/test en ligne de l'université hongroise.",
          "Recevoir la lettre d'admission officielle (et lettre d'attribution si boursier).",
          "Déposer la demande de visa D à l'Ambassade de Hongrie à Tunis."
      ],
      "financialProof": "Pour les autofinancés : ~550–700 €/mois + scolarité. Totalement exonéré de preuve financière pour les boursiers Stipendium Hungaricum (~250 places/an pour la Tunisie).",
      "workRights": "Autorisé à travailler jusqu'à 30 heures/semaine pendant les trimestres et temps plein pendant les vacances.",
      "scholarships": "Stipendium Hungaricum (accord bilatéral Tunisie-Hongrie : scolarité 100% gratuite, allocation mensuelle, dortoir ou aide logement et assurance santé).",
      "teachingLanguage": "Anglais (IELTS 5.5–6.5 selon cursus : Ingénierie, Informatique, Médecine) ou Hongrois.",
      "specialDocs": [
          "Lettre d'admission de l'université (+ Award Letter Tempus si boursier)",
          "Passeport valide et preuve de logement (dortoir ou bail)",
          "Certificat médical exigé par l'université / consulat",
          "Justificatif de ressources (si autofinancé) et billet réservé"
      ],
      "estimated": false,
      "needsVerification": false
  },
  IE: {
      "code": "IE",
      "name": "Irlande",
      "flag": "🇮🇪",
      "currency": "EUR",
      "livingCostPerMonth": 1150,
      "visaFee": 60,
      "campusFranceFee": 0,
      "insuranceAnnual": 220,
      "flightRoundTrip": 340,
      "sourceId": "s_ie",
      "visaType": "Long Stay Study Visa (Stamp 2)",
      "appointmentCenter": "VFS Global / Ambassade d'Irlande compétente pour la Tunisie",
      "steps": [
          "Recevoir l'offre d'admission d'un établissement figurant sur la liste ILEP.",
          "Payer la scolarité (1ère année ou min. 6 000 € selon règle consulaire).",
          "Soumettre la demande en ligne sur AVATS avec preuve de 10 000 € pour les frais de vie.",
          "À l'arrivée en Irlande : s'enregistrer auprès de l'Immigration (IRP Stamp 2)."
      ],
      "financialProof": "10 000 € minimum disponibles immédiatement pour la 1ère année de vie (cours ≥ 8 mois), en plus du paiement de la 1ère année de frais de scolarité.",
      "workRights": "Autorisé à travailler 20h/semaine pendant les cours et 40h/semaine pendant les vacances (juin-septembre et mi-décembre–mi-janvier) + Stamp 1G post-études (1 à 2 ans).",
      "scholarships": "Government of Ireland International Education Scholarships (GOI-IES : exonération totale + 10 000 €), bourses Trinity / UCD Global Excellence.",
      "teachingLanguage": "Anglais (IELTS 6.5+ / TOEFL 90+).",
      "specialDocs": [
          "Lettre d'acceptation officielle et reçu de paiement des frais de scolarité",
          "Relevés bancaires sur 6 mois prouvant 10 000 € accessibles",
          "Assurance médicale privée valide en Irlande",
          "Diplômes et relevés traduits en anglais"
      ],
      "estimated": false,
      "needsVerification": false
  },
  SE: {
      "code": "SE",
      "name": "Suède",
      "flag": "🇸🇪",
      "currency": "SEK",
      "livingCostPerMonth": 10656,
      "visaFee": 1500,
      "campusFranceFee": 0,
      "insuranceAnnual": 2500,
      "flightRoundTrip": 350,
      "sourceId": "s_se",
      "visaType": "Permis de séjour pour études (Migrationsverket)",
      "appointmentCenter": "Ambassade de Suède à Tunis (biométrie)",
      "steps": [
          "Candidater via UniversityAdmissions.se (avant mi-janvier pour la rentrée d'automne).",
          "Payer la 1ère tranche des frais de scolarité après réception de l'admission.",
          "Déposer la demande de permis de séjour en ligne auprès de Migrationsverket.",
          "Effectuer la prise d'empreintes et photo (Ambassade de Suède à Tunis)."
      ],
      "financialProof": "10 656 SEK / mois selon Migrationsverket (106 560 SEK pour 10 mois ou 127 872 SEK pour 12 mois, ~950 €/mois), en plus du paiement de la 1ère tranche de scolarité.",
      "workRights": "Aucune limite légale d'heures de travail pendant la durée du permis de séjour étudiant en Suède (priorité donnée à la réussite des crédits ECTS).",
      "scholarships": "Swedish Institute Scholarships for Global Professionals (SISGP — bourse complète), bourses d'exemption des universités (KTH, Lund, Chalmers).",
      "teachingLanguage": "Anglais (IELTS 6.5+ / TOEFL 90+ pour la quasi-totalité des Masters) ou Suédois.",
      "specialDocs": [
          "Notification d'admission (Notification of Selection Results) et reçu de paiement scolarité",
          "Relevés bancaires prouvant 10 656 SEK/mois sur la durée du permis",
          "Attestation d'assurance santé complète (si cursus < 1 an)",
          "Passeport valide"
      ],
      "estimated": false,
      "needsVerification": false
  },
  AT: {
      "code": "AT",
      "name": "Autriche",
      "flag": "🇦🇹",
      "currency": "EUR",
      "livingCostPerMonth": 1100,
      "visaFee": 160,
      "campusFranceFee": 0,
      "insuranceAnnual": 840,
      "flightRoundTrip": 280,
      "sourceId": "s_at",
      "visaType": "Permis de séjour étudiant (Aufenthaltsbewilligung Student) + Visa D",
      "appointmentCenter": "Ambassade d'Autriche à Tunis",
      "steps": [
          "Déposer la candidature à l'université autrichienne (avec diplômes légalisés/apostillés).",
          "Obtenir la lettre d'admission (Zulassungsbescheid).",
          "Déposer la demande de permis de séjour à l'Ambassade d'Autriche à Tunis.",
          "Une fois approuvé : retirer le visa D d'entrée puis la carte de séjour en Autriche."
      ],
      "financialProof": "Environ 1 000 à 1 200 € / mois (12 000 à 14 400 €/an selon l'âge) sur compte bancaire personnel, ainsi que preuve de logement et d'assurance. Frais de scolarité publics : 726,72 €/semestre + ~25 € ÖH.",
      "workRights": "Autorisé à travailler jusqu'à 20 heures/semaine (avec permis de travail AMS demandé par l'employeur).",
      "scholarships": "Bourses OeAD (Ernst Mach Grant, bourses de recherche), bourses d'excellence des universités.",
      "teachingLanguage": "Allemand (niveau C1/B2 selon université) ou Anglais (Masters internationaux).",
      "specialDocs": [
          "Lettre d'admission (Zulassungsbescheid) + preuve de légalisation/apostille",
          "Relevé bancaire personnel prouvant ~12 000–14 400 €/an",
          "Contrat de logement (OeAD / dortoir / bail) et extrait B3 apostillé",
          "Assurance santé valide dès l'arrivée"
      ],
      "estimated": false,
      "needsVerification": false
  },
  FI: {
      "code": "FI",
      "name": "Finlande",
      "flag": "🇫🇮",
      "currency": "EUR",
      "livingCostPerMonth": 800,
      "visaFee": 350,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 380,
      "sourceId": "s_fi",
      "visaType": "Permis de séjour pour études (Migri)",
      "appointmentCenter": "Ambassade de Finlande à Tunis (VFS / Enter Finland)",
      "steps": [
          "Postuler via Studyinfo.fi (janvier pour les cursus en anglais).",
          "Accepter l'offre et régler les frais de scolarité (ou obtenir une bourse de l'université).",
          "Soumettre la demande de permis sur Enter Finland (Migri) avec preuve de 9 600 €.",
          "Valider l'identité/biométrie à Tunis et recevoir la carte de séjour."
      ],
      "financialProof": "800 € / mois selon Migri (9 600 € pour 12 mois) disponibles sur un compte bancaire personnel, en plus du paiement des frais de scolarité de la 1ère année.",
      "workRights": "Autorisé à travailler en moyenne jusqu'à 30 heures/semaine sur l'année civile (sans limite stricte pendant les vacances).",
      "scholarships": "Finland Scholarship & bourses d'exonération (50% à 100%) accordées directement lors de l'admission par les universités (Aalto, Helsinki).",
      "teachingLanguage": "Anglais (IELTS 6.5+ / TOEFL 92+ pour les programmes internationaux) ou Finnois/Suédois.",
      "specialDocs": [
          "Lettre d'admission officielle et reçu de paiement des frais de scolarité",
          "Relevé bancaire personnel montrant au moins 9 600 € liquides",
          "Assurance maladie privée couvrant jusqu'à 40 000 € à 120 000 € de frais médicaux",
          "Passeport valide"
      ],
      "estimated": false,
      "needsVerification": false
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
      "livingCostPerMonth": 1550,
      "visaFee": 80,
      "campusFranceFee": 0,
      "insuranceAnnual": 250,
      "flightRoundTrip": 280,
      "sourceId": "s_lu",
      "visaType": "Autorisation de séjour temporaire (AST) + Visa D",
      "appointmentCenter": "Ambassade du Luxembourg / Représentation consulaire compétente",
      "steps": [
          "Obtenir l'admission à l'Université du Luxembourg (frais 400 €/semestre).",
          "Soumettre la demande d'AST à la Direction de l'Immigration (MAEE Luxembourg).",
          "Justifier au moins 80% du salaire social minimum (~18 652 €/an).",
          "Retirer le visa D et s'inscrire à la commune dans les 3 jours suivant l'arrivée."
      ],
      "financialProof": "80% du salaire social minimum luxembourgeois : environ 18 652 € / an (~1 554 €/mois) via compte bancaire ou prise en charge certifiée.",
      "workRights": "Autorisé à travailler jusqu'à 15 heures/semaine en moyenne sur le mois (sans limite pendant les vacances universitaires).",
      "scholarships": "Bourse Guillaume Dupaix (Master d'excellence Uni.lu : 10 000 €/an), aides financières de l'État luxembourgeois (selon conditions).",
      "teachingLanguage": "Français, Anglais et Allemand (cursus multilingues uniques en Europe).",
      "specialDocs": [
          "Lettre d'admission définitive de l'Université du Luxembourg",
          "Extrait de casier judiciaire (B3) apostillé",
          "Preuve de ressources (~18 652 €/an)",
          "Assurance santé et justificatif de logement"
      ],
      "estimated": false,
      "needsVerification": false
  },
  NO: {
      "code": "NO",
      "name": "Norvège",
      "flag": "🇳🇴",
      "currency": "NOK",
      "livingCostPerMonth": 14197,
      "visaFee": 6300,
      "campusFranceFee": 0,
      "insuranceAnnual": 0,
      "flightRoundTrip": 380,
      "sourceId": "s_no",
      "visaType": "Permis de séjour pour études (UDI)",
      "appointmentCenter": "VFS Global / Ambassade de Norvège compétente",
      "steps": [
          "Candidater sur le portail de l'université norvégienne (décembre-janvier).",
          "Payer les frais de scolarité et transférer le dépôt de subsistance (170 368 NOK) sur le compte de l'université.",
          "Déposer la demande de permis d'études auprès de l'UDI.",
          "Enregistrement à la police et carte de séjour à l'arrivée."
      ],
      "financialProof": "170 368 NOK / an (norme UDI, ~14 197 NOK/mois) transférés sur le compte de dépôt de l'université norvégienne, en plus des frais de scolarité annuels.",
      "workRights": "Autorisé à travailler jusqu'à 20 heures/semaine pendant les études et à temps plein pendant les vacances.",
      "scholarships": "Bourses institutionnelles limitées ; la Norvège facture désormais la scolarité aux étudiants hors UE/EEE.",
      "teachingLanguage": "Anglais (IELTS 6.5+ pour la majorité des Masters) ou Norvégien.",
      "specialDocs": [
          "Lettre d'admission officielle + attestation de dépôt des fonds UDI",
          "Reçu de paiement de la scolarité",
          "Justificatif de logement étudiant (SiO / Sammen)",
          "Passeport valide"
      ],
      "estimated": false,
      "needsVerification": false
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
      "currency": "USD",
      "livingCostPerMonth": 950,
      "visaFee": 30,
      "campusFranceFee": 0,
      "insuranceAnnual": 250,
      "flightRoundTrip": 900,
      "sourceId": "s_jp",
      "visaType": "Visa étudiant (Certificate of Eligibility - COE)",
      "appointmentCenter": "Ambassade du Japon à Tunis",
      "steps": [
          "Candidater à la bourse MEXT (via l'Ambassade du Japon à Tunis) ou directement à l'université.",
          "L'université japonaise demande le Certificate of Eligibility (COE) à l'Immigration.",
          "Déposer la demande de visa étudiant à l'Ambassade du Japon à Tunis avec le COE.",
          "À l'arrivée : recevoir la Residence Card (Zairyu Card) et s'affilier au National Health Insurance."
      ],
      "financialProof": "Pour les autofinancés : environ 1,5 à 2 millions JPY (~10 000–13 500 USD/an) + scolarité. Aucune preuve de fonds exigée pour les lauréats MEXT (117 000 à 145 000 JPY/mois versés).",
      "workRights": "Autorisé à travailler jusqu'à 28 heures/semaine (avec autorisation 'Shikakugai Katsudo Kyoka').",
      "scholarships": "Bourses MEXT (gouvernement japonais : scolarité totale, vol A/R, allocation mensuelle) et bourses JASSO.",
      "teachingLanguage": "Anglais (programmes G30/PEAK/IME) ou Japonais (JLPT N2/N1).",
      "specialDocs": [
          "Certificate of Eligibility (COE) délivré par le Japon",
          "Lettre d'admission et attestation MEXT ou relevés bancaires",
          "Passeport valide et formulaire de visa",
          "Diplômes traduits en anglais ou japonais"
      ],
      "estimated": false,
      "needsVerification": false
  },
  KR: {
      "code": "KR",
      "name": "Corée du Sud",
      "flag": "🇰🇷",
      "currency": "USD",
      "livingCostPerMonth": 850,
      "visaFee": 60,
      "campusFranceFee": 0,
      "insuranceAnnual": 600,
      "flightRoundTrip": 900,
      "sourceId": "s_kr",
      "visaType": "Visa étudiant D-2",
      "appointmentCenter": "Ambassade de la République de Corée à Tunis",
      "steps": [
          "Postuler via Global Korea Scholarship (GKS) ou directement aux universités (KAIST, SNU, POSTECH...).",
          "Recevoir le Certificate of Admission (CoA).",
          "Déposer la demande de visa D-2 à l'Ambassade de Corée à Tunis.",
          "À l'arrivée : demander l'Alien Registration Card (ARC) et s'inscrire à la NHIS."
      ],
      "financialProof": "Pour les autofinancés : relevé bancaire de 18 000 à 20 000 USD (ou 20–30 M KRW) selon l'université. Totalement couvert pour les lauréats GKS (900 000 à 1 500 000 KRW/mois).",
      "workRights": "Autorisé à travailler à temps partiel (jusqu'à 20–25h/semaine selon niveau et TOPIK) après autorisation du bureau d'immigration.",
      "scholarships": "Global Korea Scholarship (GKS : 100% frais, vol, assurance, 1 an de coréen et bourse mensuelle) et bourses complètes KAIST.",
      "teachingLanguage": "Anglais (IELTS/TOEFL — ~80% des cours à KAIST en anglais) ou Coréen (TOPIK 3+).",
      "specialDocs": [
          "Certificate of Admission (CoA) officiel de l'université coréenne",
          "Preuve de fonds (18 000–20 000 USD) ou attestation de bourse GKS/KAIST",
          "Diplômes apostillés (Apostille de La Haye en Tunisie)",
          "Test de tuberculose si demandé par le consulat"
      ],
      "estimated": false,
      "needsVerification": false
  },
  AE: {
      "code": "AE",
      "name": "Émirats arabes unis",
      "flag": "🇦🇪",
      "currency": "USD",
      "livingCostPerMonth": 1100,
      "visaFee": 800,
      "campusFranceFee": 0,
      "insuranceAnnual": 450,
      "flightRoundTrip": 450,
      "sourceId": "s_ae",
      "visaType": "Student Residence Visa (sponsorisé par l'université)",
      "appointmentCenter": "Procédure en ligne via l'université émiratie (ICP / GDRFA)",
      "steps": [
          "Obtenir l'offre d'admission d'une université accréditée (Khalifa University, NYUAD, UOS...).",
          "Régler l'acompte de scolarité et les frais de parrainage visa auprès de l'université.",
          "L'université émet le permis d'entrée (e-Visa) en ligne.",
          "À l'arrivée : examen médical, Emirates ID et vignette/e-résidence."
      ],
      "financialProof": "L'université sponsorise le visa directement après paiement des frais initiaux/dépôt de garantie ; bourses complètes disponibles dans les pôles de recherche (Khalifa University, MBZUAI).",
      "workRights": "Stages et emplois étudiants sur campus autorisés sous réserve d'accord du sponsor universitaire et permis MOHRE.",
      "scholarships": "Bourses complètes MBZUAI (IA) et Khalifa University (Master/Doctorat : scolarité + logement + allocation mensuelle).",
      "teachingLanguage": "Anglais (IELTS 6.0–6.5+ / TOEFL).",
      "specialDocs": [
          "Lettre d'admission et confirmation de parrainage de l'université",
          "Diplômes attestés par le Ministère tunisien + Ambassade des EAU à Tunis",
          "Passeport valide > 6 mois et photos biométriques",
          "Reçu de dépôt visa/scolarité"
      ],
      "estimated": false,
      "needsVerification": false
  },
  QA: {
      "code": "QA",
      "name": "Qatar",
      "flag": "🇶🇦",
      "currency": "USD",
      "livingCostPerMonth": 1100,
      "visaFee": 150,
      "campusFranceFee": 0,
      "insuranceAnnual": 300,
      "flightRoundTrip": 450,
      "sourceId": "s_qa",
      "visaType": "Student Residence Permit (Education City / Qatar University)",
      "appointmentCenter": "Procédure directe via l'université qatarie (MOI Qatar)",
      "steps": [
          "Postuler à Qatar University ou aux campus d'Education City (CMU-Q, TAMUQ, HBKU...).",
          "Obtenir l'admission et la bourse ou garantie financière.",
          "L'université soumet la demande de visa étudiant au Ministère de l'Intérieur (MOI).",
          "À l'arrivée : test médical, empreintes et carte QID."
      ],
      "financialProof": "Validation financière gérée par l'université sponsor (dépôt scolarité + logement ou attribution de bourse Qatar Foundation / Qatar University).",
      "workRights": "Emplois étudiants autorisés sur campus avec accord de l'établissement.",
      "scholarships": "Bourses d'excellence Qatar University (scolarité + logement + billet annuel), bourses HBKU / Qatar Foundation.",
      "teachingLanguage": "Anglais (IELTS/TOEFL) ou Arabe selon faculté.",
      "specialDocs": [
          "Lettre d'admission officielle + parrainage universitaire",
          "Diplômes et relevés légalisés et attestés par l'Ambassade du Qatar à Tunis",
          "Extrait B3 apostillé/attesté",
          "Passeport valide"
      ],
      "estimated": false,
      "needsVerification": false
  },
  MY: {
      "code": "MY",
      "name": "Malaisie",
      "flag": "🇲🇾",
      "currency": "USD",
      "livingCostPerMonth": 480,
      "visaFee": 250,
      "campusFranceFee": 0,
      "insuranceAnnual": 150,
      "flightRoundTrip": 780,
      "sourceId": "s_my",
      "visaType": "Student Pass & VAL via EMGS (Education Malaysia Global Services)",
      "appointmentCenter": "Portail EMGS + Ambassade de Malaisie (si eVAL requis)",
      "steps": [
          "Obtenir la lettre d'offre de l'université malaisienne (UM, UTM, UPM...).",
          "L'université dépose votre dossier sur EMGS pour obtenir le VAL (Visa Approval Letter).",
          "Obtenir l'eVisa / Single Entry Visa à l'entrée en Malaisie avec le VAL.",
          "Examen médical post-arrivée et délivrance du Student Pass (i-Kad)."
      ],
      "financialProof": "Pas de compte bloqué élevé exigé : paiement des frais EMGS + 1er semestre de scolarité (~1 500–2 500 USD) et relevé bancaire simple couvrant ~30 000–40 000 MYR/an.",
      "workRights": "Autorisé à travailler jusqu'à 20 heures/semaine pendant les vacances semestrielles dans des secteurs autorisés (avec accord EMGS/Immigration).",
      "scholarships": "Malaysia International Scholarship (MIS) pour Master/Doctorat et bourses des universités publiques.",
      "teachingLanguage": "Anglais (IELTS 5.5–6.5 / TOEFL).",
      "specialDocs": [
          "Offer Letter de l'université + Visa Approval Letter (VAL) EMGS",
          "Formulaire de bilan médical pré-arrivée",
          "Diplômes et relevés traduits en anglais et certifiés",
          "Passeport valide ≥ 18 mois"
      ],
      "estimated": false,
      "needsVerification": false
  },
  US: {
      "code": "US",
      "name": "États-Unis",
      "flag": "🇺🇸",
      "currency": "USD",
      "livingCostPerMonth": 1550,
      "visaFee": 535,
      "campusFranceFee": 0,
      "insuranceAnnual": 1600,
      "flightRoundTrip": 880,
      "sourceId": "s_us",
      "visaType": "Visa étudiant F-1 (Formulaire I-20 + Frais SEVIS I-901)",
      "appointmentCenter": "Ambassade des États-Unis à Tunis (Les Berges du Lac 2)",
      "steps": [
          "Candidater aux universités américaines (Common App / portails gradués, SAT/GRE/TOEFL).",
          "Prouver les fonds de la 1ère année pour recevoir le formulaire officiel I-20.",
          "Payer les frais SEVIS I-901 (350 $) et remplir le formulaire DS-160 (185 $).",
          "Passer l'entretien consulaire en personne à l'Ambassade des États-Unis à Tunis."
      ],
      "financialProof": "Obligatoire : prouver des fonds liquides (comptes bancaires, assistantships ou bourses) couvrant 100% du coût estimé de la 1ère année figurant sur le Form I-20 (souvent 25 000 à 65 000 USD/an).",
      "workRights": "20h/semaine sur le campus dès le 1er jour ; stages CPT puis travail post-diplôme OPT (12 mois, ou 36 mois pour les filières STEM).",
      "scholarships": "Programme Fulbright Tunisie (Master), bourses 'need-based / merit' des universités, Teaching/Research Assistantships (TA/RA).",
      "teachingLanguage": "Anglais (TOEFL iBT / IELTS / Duolingo English Test).",
      "specialDocs": [
          "Formulaire I-20 original signé par le DSO de l'université",
          "Reçu de paiement SEVIS I-901 (350 $) et confirmation DS-160",
          "Preuves financières exactes couvrant le montant du I-20",
          "Relevés scolaires/universitaires et scores officiels (TOEFL/SAT/GRE)"
      ],
      "estimated": false,
      "needsVerification": false
  },
  AU: {
      "code": "AU",
      "name": "Australie",
      "flag": "🇦🇺",
      "currency": "AUD",
      "livingCostPerMonth": 2476,
      "visaFee": 1600,
      "campusFranceFee": 0,
      "insuranceAnnual": 650,
      "flightRoundTrip": 1450,
      "sourceId": "s_au",
      "visaType": "Student Visa (Subclass 500) + CoE",
      "appointmentCenter": "Demande en ligne ImmiAccount + Biométrie VFS Global Tunis",
      "steps": [
          "Recevoir la Confirmation of Enrolment (CoE) après paiement du 1er semestre et de l'assurance OSHC.",
          "Réunir la preuve de capacité financière (29 710 AUD/an + reste scolarité 1ère année + billet).",
          "Soumettre le visa Subclass 500 en ligne via ImmiAccount avec déclaration Genuine Student.",
          "Effectuer la biométrie (VFS Global) et l'examen médical agréé."
      ],
      "financialProof": "29 710 AUD / an minimum pour les frais de vie (norme Home Affairs), plus les frais de scolarité de la 1ère année (moins acompte payé) et ~2 500 AUD pour les billets d'avion (ou revenu annuel parental ≥ 87 856 AUD).",
      "workRights": "Autorisé à travailler jusqu'à 48 heures par quinzaine (24h/semaine) pendant les semestres et sans limite pendant les vacances + visa post-études (Temporary Graduate 485).",
      "scholarships": "Destination Australia, bourses d'excellence internationale (20% à 50% de réduction à Melbourne, UNSW, Sydney) et Research Training Program (RTP).",
      "teachingLanguage": "Anglais (IELTS 6.5+ / PTE Academic / TOEFL iBT).",
      "specialDocs": [
          "Confirmation of Enrolment (CoE) délivrée par l'université australienne",
          "Couverture santé OSHC (Overseas Student Health Cover) pour toute la durée",
          "Preuves financières (29 710 AUD + 1ère année de scolarité + voyage)",
          "Réponse au critère Genuine Student (GS) et IELTS/PTE valide"
      ],
      "estimated": false,
      "needsVerification": false
  }
};
