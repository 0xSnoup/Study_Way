/**
 * StudyWay Tunisia - Universities & Higher Education Institutions
 */
export const UNIVERSITIES = [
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
  },

  // ROYAUME-UNI
  {
    id: "imperial",
    name: "Imperial College London",
    city: "Londres",
    country: "GB",
    ranking: "Top 10 mondial (QS World Ranking)",
    sourceId: "s_gb",
    website: "https://www.imperial.ac.uk",
    description: "Université britannique de rang mondial exclusivement dédiée aux sciences, à l'ingénierie, à la médecine et au management, au cœur de South Kensington à Londres.",
    advantages: ["Top 10 mondial en STEM", "Liens directs avec la finance et la tech londonienne", "Bourses Chevening & GREAT éligibles", "Employabilité internationale exceptionnelle"],
    tags: ["Londres", "STEM", "Top 10", "Royaume-Uni"]
  },
  {
    id: "manchester",
    name: "The University of Manchester",
    city: "Manchester",
    country: "GB",
    ranking: "Top 35 mondial (Russell Group)",
    sourceId: "s_gb",
    website: "https://www.manchester.ac.uk",
    description: "Membre prestigieux du Russell Group, réputé pour l'informatique, les sciences des matériaux, le génie civil et une vie étudiante plus abordable que Londres.",
    advantages: ["Coût de la vie inférieur à Londres", "Membre du Russell Group", "Forte communauté étudiante internationale", "Bourses de mérite Manchester"],
    tags: ["Russell Group", "Ingénierie", "Manchester", "Public"]
  },

  // PAYS-BAS
  {
    id: "tudelft",
    name: "Delft University of Technology (TU Delft)",
    city: "Delft",
    country: "NL",
    ranking: "Top 15 mondial en Ingénierie & Architecture (QS)",
    sourceId: "s_nl",
    website: "https://www.tudelft.nl",
    description: "Première université technologique des Pays-Bas, référence mondiale en génie aérospatial, architecture, robotique, IA et génie civil.",
    advantages: ["100% des Masters en anglais", "Pôle d'innovation High-Tech européen", "Bourses Justus & Louise van Effen", "Ville étudiante cyclable proche de Rotterdam/La Haye"],
    tags: ["Ingénierie", "Architecture", "Pays-Bas", "Public"]
  },
  {
    id: "uva",
    name: "University of Amsterdam (UvA)",
    city: "Amsterdam",
    country: "NL",
    ranking: "Top 60 mondial (QS)",
    sourceId: "s_nl",
    website: "https://www.uva.nl",
    description: "Grande université de recherche au cœur d'Amsterdam, reconnue mondialement pour la science des données, l'économie, le droit international et l'intelligence artificielle.",
    advantages: ["Nombreux Bachelors et Masters en anglais", "Écosystème startup & fintech d'Amsterdam", "Amsterdam Merit Scholarships", "Forte dimension internationale"],
    tags: ["Data Science", "Économie", "Amsterdam", "Public"]
  },

  // ESPAGNE
  {
    id: "ub",
    name: "Universitat de Barcelona (UB)",
    city: "Barcelone",
    country: "ES",
    ranking: "1ère université d'Espagne (QS & Shanghai)",
    sourceId: "s_es",
    website: "https://www.ub.edu",
    description: "Université publique historique de Barcelone offrant un vaste éventail de formations en sciences biomédicales, informatique, architecture et économie.",
    advantages: ["Droits universitaires publics abordables", "Climat méditerranéen proche de la Tunisie", "Ville tech & mobile hub (MWC)", "Qualité de recherche reconnue"],
    tags: ["Barcelone", "Public", "Médecine", "Espagne"]
  },
  {
    id: "uc3m",
    name: "Universidad Carlos III de Madrid (UC3M)",
    city: "Madrid",
    country: "ES",
    ranking: "Top Espagne en Ingénierie & Économie bilingue",
    sourceId: "s_es",
    website: "https://www.uc3m.es",
    description: "Université publique madrilène très internationale, pionnière en Espagne pour les cursus bilingues espagnol/anglais et 100% anglais en informatique, finance et génie.",
    advantages: ["Cursus 100% en anglais dès la Licence", "Frais publics compétitifs", "Forte insertion en entreprise à Madrid", "Campus modernes (Leganés / Getafe)"],
    tags: ["Madrid", "Bilingue", "Ingénierie", "Public"]
  },

  // SUISSE
  {
    id: "ethz",
    name: "ETH Zürich (École Polytechnique Fédérale de Zurich)",
    city: "Zurich",
    country: "CH",
    ranking: "Top 10 mondial & 1ère d'Europe continentale (QS)",
    sourceId: "s_ch",
    website: "https://ethz.ch",
    description: "Institution scientifique d'élite mondiale (Albert Einstein), offrant des frais de scolarité modérés par rapport aux universités anglo-saxonnes.",
    advantages: ["Scolarité internationale modérée (~4 380 CHF/an)", "Bourses ESOP d'excellence", "Laboratoires et recherche de niveau Nobel", "Salaires d'ingénieurs très élevés en Suisse"],
    tags: ["Top 10", "IA & Robotique", "Zurich", "Public"]
  },
  {
    id: "epfl",
    name: "EPFL (École Polytechnique Fédérale de Lausanne)",
    city: "Lausanne",
    country: "CH",
    ranking: "Top 30 mondial (QS)",
    sourceId: "s_ch",
    website: "https://www.epfl.ch",
    description: "Grande école polytechnique francophone et anglophone au bord du lac Léman, très prisée par les bacheliers et ingénieurs tunisiens.",
    advantages: ["Bachelor en français · Masters en anglais", "Frais fédéraux (~4 380 CHF/an)", "Campus ultra-moderne (Rolex Learning Center)", "Pôle IA, cybersécurité et biotech"],
    tags: ["Francophone", "Lausanne", "Polytechnique", "Suisse"]
  },

  // TURQUIE
  {
    id: "metu",
    name: "Middle East Technical University (METU / ODTÜ)",
    city: "Ankara",
    country: "TR",
    ranking: "1ère université d'ingénierie publique de Turquie",
    sourceId: "s_tr",
    website: "https://www.metu.edu.tr",
    description: "Université publique d'excellence dont 100% des cours sont enseignés en anglais, dotée d'un immense technopôle et très reconnue en Europe et en Amérique du Nord.",
    advantages: ["100% enseignement en anglais", "Éligible à Türkiye Bursları", "Frais publics très accessibles", "Accréditation ABET en ingénierie"],
    tags: ["Anglophone", "Ingénierie", "Ankara", "Turquie"]
  },

  // ROUMANIE
  {
    id: "umfcd",
    name: "Université de Médecine et Pharmacie Carol Davila",
    city: "Bucarest",
    country: "RO",
    ranking: "1ère université médicale de Roumanie",
    sourceId: "s_ro",
    website: "https://umfcd.ro",
    description: "Institution médicale historique à Bucarest proposant des cursus complets de Médecine, Médecine Dentaire et Pharmacie en anglais et en français, reconnus dans toute l'UE.",
    advantages: ["Diplôme médical reconnu dans l'UE", "Cursus en anglais ou français", "Coût de la vie économique", "Forte présence d'étudiants maghrébins"],
    tags: ["Médecine", "Bucarest", "UE", "Roumanie"]
  },

  // HONGRIE
  {
    id: "elte",
    name: "Eötvös Loránd University (ELTE) & Semmelweis",
    city: "Budapest",
    country: "HU",
    ranking: "1ère université de recherche de Hongrie",
    sourceId: "s_hu",
    website: "https://www.elte.hu",
    description: "Université publique prestigieuse au cœur de Budapest, partenaire clé du programme de bourse complète Stipendium Hungaricum pour les étudiants tunisiens.",
    advantages: ["Éligible Stipendium Hungaricum (250 places Tunisie)", "Nombreux cursus en anglais", "Coût de la vie abordable à Budapest", "Diplômes européens LMD"],
    tags: ["Bourse complète", "Budapest", "Informatique", "Hongrie"]
  },

  // POLOGNE
  {
    id: "wut",
    name: "Warsaw University of Technology (Politechnika Warszawska)",
    city: "Varsovie",
    country: "PL",
    ranking: "1ère université technologique de Pologne",
    sourceId: "s_pl",
    website: "https://www.pw.edu.pl",
    description: "Grande université polytechnique proposant des Bachelors et Masters 100% en anglais en informatique, cybersécurité, télécoms et génie électrique à des tarifs compétitifs.",
    advantages: ["Frais d'études 3 000–4 500 €/an", "100% en anglais", "Marché IT très dynamique à Varsovie", "Travail autorisé sans permis additionnel"],
    tags: ["Varsovie", "Technologie", "Anglophone", "Pologne"]
  },

  // PORTUGAL
  {
    id: "ulisboa",
    name: "Universidade de Lisboa (Técnico Lisboa / ULisboa)",
    city: "Lisbonne",
    country: "PT",
    ranking: "1ère université du Portugal (QS & Shanghai)",
    sourceId: "s_pt",
    website: "https://www.ulisboa.pt",
    description: "Regroupant l'Instituto Superior Técnico (IST), elle forme l'élite des ingénieurs, informaticiens et architectes portugais et internationaux à Lisbonne.",
    advantages: ["Excellence en génie & IA (IST)", "Frais modérés pour les internationaux", "Hub technologique européen (Web Summit)", "Qualité de vie et climat doux"],
    tags: ["Lisbonne", "Ingénierie", "Architecture", "Portugal"]
  },

  // IRLANDE
  {
    id: "tcd",
    name: "Trinity College Dublin (TCD)",
    city: "Dublin",
    country: "IE",
    ranking: "1ère université d'Irlande (Top 90 mondial QS)",
    sourceId: "s_ie",
    website: "https://www.tcd.ie",
    description: "Université historique au cœur de Dublin, à deux pas des sièges européens de Google, Meta, Apple et Microsoft, avec visa de travail post-études de 1 à 2 ans.",
    advantages: ["Silicon Docks de Dublin", "Visa post-études Stamp 1G (2 ans Master)", "Bourses GOI-IES disponibles", "100% anglophone dans l'UE"],
    tags: ["Dublin", "Big Tech", "Anglophone", "Irlande"]
  },

  // SUÈDE
  {
    id: "kth",
    name: "KTH Royal Institute of Technology",
    city: "Stockholm",
    country: "SE",
    ranking: "Top 100 mondial & 1ère polytechnique de Suède",
    sourceId: "s_se",
    website: "https://www.kth.se",
    description: "Institut royal de technologie de Stockholm, reconnu mondialement pour l'IA, les systèmes embarqués, l'énergie durable et l'architecture.",
    advantages: ["Écosystème startup licorne de Stockholm", "100% des Masters en anglais", "Aucune limite d'heures de job étudiant", "Bourses SISGP & KTH"],
    tags: ["Stockholm", "Tech & IA", "Suède", "Public"]
  },

  // AUTRICHE
  {
    id: "univie",
    name: "TU Wien & Universität Wien",
    city: "Vienne",
    country: "AT",
    ranking: "Top universités d'Autriche (Vienne)",
    sourceId: "s_at",
    website: "https://www.tuwien.at",
    description: "Les deux pôles publics majeurs de Vienne, offrant des études en informatique, mathématiques, droit et gestion à seulement ~1 453 €/an pour les non-UE.",
    advantages: ["Frais publics très bas (~1 453 €/an)", "Vienne classée ville la plus agréable au monde", "Recherche européenne de pointe", "Bourses OeAD disponibles"],
    tags: ["Vienne", "Frais modérés", "Informatique", "Autriche"]
  },

  // FINLANDE
  {
    id: "aalto",
    name: "Aalto University",
    city: "Espoo (Helsinki)",
    country: "FI",
    ranking: "Top 120 mondial · Design, Tech & Business",
    sourceId: "s_fi",
    website: "https://www.aalto.fi",
    description: "Université multidisciplinaire finlandaise née de la fusion entre technologie, design et école de commerce, avec un généreux programme de bourses d'exonération.",
    advantages: ["Bourses d'exonération 50% à 100% à l'admission", "Référence mondiale en Design & IA", "Écosystème Slush & Nokia", "Cursus 100% en anglais"],
    tags: ["Helsinki", "Design & Tech", "Bourses", "Finlande"]
  },

  // LUXEMBOURG
  {
    id: "unilu",
    name: "Université du Luxembourg",
    city: "Esch-sur-Alzette / Luxembourg",
    country: "LU",
    ranking: "Université de recherche multilingue européenne",
    sourceId: "s_lu",
    website: "https://www.uni.lu",
    description: "Université publique européenne située au cœur d'un grand pôle financier et institutionnel de l'UE, facturant seulement 800 €/an même aux étudiants non-UE.",
    advantages: ["Frais identiques pour tous : 400 €/semestre", "Cursus bilingues/trilingues (FR/EN)", "Forte demande en Finance, Droit UE & Cybersécurité", "Bourse Guillaume Dupaix"],
    tags: ["Multilingue", "Finance & Droit", "Frais bas", "Luxembourg"]
  },

  // ÉTATS-UNIS
  {
    id: "gatech",
    name: "Georgia Institute of Technology (Georgia Tech)",
    city: "Atlanta",
    country: "US",
    ranking: "Top 10 US en Ingénierie & Computer Science",
    sourceId: "s_us",
    website: "https://www.gatech.edu",
    description: "Université publique américaine de tout premier plan en génie, cybersécurité et science des données, offrant d'excellentes opportunités de TA/RA et d'OPT STEM (36 mois).",
    advantages: ["Top 10 américain en Computer Science", "OPT STEM de 36 mois après diplôme", "Assistantships TA/RA possibles en Master/PhD", "Campus technologique à Atlanta"],
    tags: ["USA", "STEM", "OPT 36 mois", "Public"]
  },

  // AUSTRALIE
  {
    id: "unimelb",
    name: "The University of Melbourne",
    city: "Melbourne",
    country: "AU",
    ranking: "1ère université d'Australie (Top 20 mondial QS)",
    sourceId: "s_au",
    website: "https://www.unimelb.edu.au",
    description: "Première université australienne, offrant un modèle de cursus flexible, des bourses d'excellence internationales et un visa post-études (Subclass 485).",
    advantages: ["Top 20 mondial (QS)", "Bourses Melbourne International (jusqu'à 50%)", "Travail étudiant 48h/quinzaine", "Visa post-études après diplôme"],
    tags: ["Australie", "Top 20", "Melbourne", "Anglophone"]
  },

  // JAPON
  {
    id: "utokyo",
    name: "The University of Tokyo (UTokyo)",
    city: "Tokyo",
    country: "JP",
    ranking: "1ère université du Japon (Top 35 mondial QS)",
    sourceId: "s_jp",
    website: "https://www.u-tokyo.ac.jp",
    description: "Université nationale d'élite du Japon, proposant des programmes internationaux entièrement en anglais (PEAK, IME, GSDM) et accessible via la bourse MEXT.",
    advantages: ["Éligible bourse complète MEXT", "Frais nationaux japonais très bas (~3 500 €/an)", "Recherche mondiale en robotique & IA", "Programmes 100% en anglais disponibles"],
    tags: ["Tokyo", "MEXT", "Robotique", "Japon"]
  },

  // CORÉE DU SUD
  {
    id: "kaist",
    name: "KAIST (Korea Advanced Institute of Science and Technology)",
    city: "Daejeon",
    country: "KR",
    ranking: "1ère université tech de Corée du Sud (Top 60 mondial)",
    sourceId: "s_kr",
    website: "https://www.kaist.ac.kr",
    description: "Le 'MIT de Corée du Sud' : plus de 80% des cours sont en anglais et la majorité des étudiants internationaux admis reçoivent une bourse couvrant 100% des frais.",
    advantages: ["Bourse complète KAIST (scolarité + allocation)", "Cursus en anglais sans barrière coréenne", "Éligible GKS (Global Korea Scholarship)", "Pointe mondiale en semi-conducteurs & IA"],
    tags: ["Corée du Sud", "Bourse complète", "Tech", "Anglophone"]
  },

  // ÉMIRATS ARABES UNIS
  {
    id: "khalifa",
    name: "Khalifa University of Science and Technology",
    city: "Abu Dhabi",
    country: "AE",
    ranking: "1ère université des Émirats arabes unis (QS)",
    sourceId: "s_ae",
    website: "https://www.ku.ac.ae",
    description: "Université de recherche d'Abu Dhabi spécialisée en IA, aérospatiale, énergie et génie biomédical, offrant des bourses complètes très attractives aux candidats internationaux.",
    advantages: ["Bourses Master/PhD couvrant scolarité + logement + salaire", "100% en anglais", "Parrainage visa géré par l'université", "Proximité culturelle & géographique avec la Tunisie"],
    tags: ["Abu Dhabi", "Bourses", "Ingénierie & IA", "EAU"]
  },

  // MALAISIE
  {
    id: "um",
    name: "Universiti Malaya (UM)",
    city: "Kuala Lumpur",
    country: "MY",
    ranking: "1ère université de Malaisie (Top 60 mondial QS)",
    sourceId: "s_my",
    website: "https://www.um.edu.my",
    description: "Première université publique malaisienne, offrant des diplômes en anglais mondialement classés à un coût annuel total parmi les plus bas du monde anglophone.",
    advantages: ["Scolarité & vie très économiques (~3 500 €/an)", "100% en anglais", "Environnement multiculturel accueillant", "Éligible Malaysia International Scholarship (MIS)"],
    tags: ["Kuala Lumpur", "Économique", "Anglophone", "Malaisie"]
  }
];
