import { Language } from "@/context/LanguageContext";
import {
  CertificateProps,
  EducationProps,
  ExperienceProps,
  ProjectProps,
} from "@/lib/types";

export const uiTranslations = {
  en: {
    nav: {
      about: "About Me",
      resume: "Resume",
      work: "Work",
      contact: "Contact Me",
      visitors: "visitors",
    },
    hero: {
      greeting: "Hi, I'm Maryem MINOUARI",
      role: "AI Engineer | Generative AI & Machine Learning",
      bio: "Master's graduate in Artificial Intelligence, passionate about building intelligent applications and deploying AI solutions. I work across machine learning, large language models, data engineering and AI-powered applications, with a focus on turning complex problems into practical solutions.",
      resumeBtn: "Resume",
      contactBtn: "Contact Me",
      findMeOn: "Find me on",
    },
    about: {
      eyebrow: "About me",
      title: "Artificial Intelligence Enthusiast & Engineer",
      paragraphs: [
        "I'm Maryem MINOUARI, an engineer with a background in Software Engineering and a Master's degree in Artificial Intelligence.",
        "I focus on developing intelligent AI solutions using machine learning and generative AI across the whole AI lifecycle.",
        "My experience spans computer vision, predictive modeling, large language models, and machine translation evaluation.",
        "Driven by curiosity, I transform emerging AI technologies into impactful, practical solutions.",
      ],
    },
    resume: {
      title: "My Resume",
      description:
        "Below is a summary of my professional experience, educational background, and key skills. Each section highlights my journey and the expertise I’ve developed throughout my career.",
      tabs: {
        experience: "experience",
        education: "education",
        skills: "skills",
        certificates: "certificates",
      },
      sections: {
        experience: {
          title: "Experience",
          description:
            "An overview of my professional internships and the practical experience I've gained in software engineering, artificial intelligence, and data science.",
        },
        education: {
          title: "Education",
          description:
            "My educational background includes a Master's degree in Artificial Intelligence and an Engineering degree in Software Engineering and Computer Systems Integration.",
        },
        skills: {
          title: "Skills",
          description:
            "I have a wide range of skills that I've developed throughout my career as a software and AI engineer.",
        },
        certificates: {
          title: "Certificates",
          description:
            "I have completed various courses and certifications to improve my skills and knowledge.",
        },
      },
    },
    work: {
      title: "Latest Work",
      subtitle: "Take a look at some of my recent projects.",
      viewAll: "View All",
      projectsTitle: "Projects",
      projectsSubtitle: "Take a look at some of my recent projects.",
    },
    projectDetail: {
      production: "Production",
      liveDemo: "Live Demo",
      latestRelease: "Latest release",
      codeOnGithub: "Code on GitHub",
      screenshots: "Screenshots",
      demoVideo: "Demo Video",
      overview: "Project Overview",
      details: "Project Details",
      technologies: "Technologies",
      timeline: "Timeline",
      team: "Team",
      features: "Features",
    },
    contact: {
      eyebrow: "Contact me",
      title: "Let's talk",
      intro:
        "I’m open to new opportunities. If you have a project in mind, need assistance with something, or just want to connect, feel free to reach out.",
      emailTitle: "Email",
      emailSubtitle: "Get in touch with me via email.",
      phoneTitle: "Phone",
      phoneSubtitle: "Give me a call.",
      addressTitle: "Address",
      form: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        submit: "Send via Gmail",
        submitting: "Sending...",
        missingFields: "Please fill in all fields.",
        missingReceiver: "The recipient email address is not configured.",
        redirecting: "Redirecting to Gmail...",
      },
    },
    resumeModal: {
      title: "Download My Resume",
      subtitle: "Please choose your preferred language:",
      english: "English",
      french: "Français",
    },
    footer: {
      rights: "All Rights Reserved.",
    },
    notFound: {
      code: "404 error",
      title: "Page not found",
      description:
        "Sorry, the page you are looking for doesn't exist. Here are some helpful links:",
      goBack: "Go back",
      home: "Take me home",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      resume: "Parcours",
      work: "Projets",
      contact: "Me contacter",
      visitors: "visiteurs",
    },
    hero: {
      greeting: "Bonjour, je suis Maryem MINOUARI",
      role: "Ingénieure IA | IA Générative & Machine Learning",
      bio: "Diplômée d'un Master en Intelligence Artificielle, passionnée par la conception d'applications intelligentes et le déploiement de solutions d'IA. J'interviens en machine learning, grands modèles de langage, ingénierie des données et applications propulsées par l'IA, afin de transformer des problématiques complexes en solutions concrètes.",
      resumeBtn: "CV",
      contactBtn: "Me contacter",
      findMeOn: "Retrouvez-moi sur",
    },
    about: {
      eyebrow: "À propos de moi",
      title: "Passionnée & Ingénieure en Intelligence Artificielle",
      paragraphs: [
        "Je suis Maryem MINOUARI, ingénieure diplômée en génie logiciel et titulaire d'un Master en Intelligence Artificielle.",
        "Je me consacre au développement de solutions d'IA intelligentes s'appuyant sur le machine learning et l'IA générative sur l'ensemble du cycle de vie de l'IA.",
        "Mon expérience couvre la vision par ordinateur, la modélisation prédictive, les grands modèles de langage (LLM) et l'évaluation de la traduction automatique.",
        "Animée par la curiosité, je transforme les technologies émergentes d'IA en solutions pratiques et à fort impact.",
      ],
    },
    resume: {
      title: "Mon Parcours",
      description:
        "Voici un résumé de mes expériences professionnelles, de ma formation académique et de mes compétences clés. Chaque section met en lumière mon parcours et l'expertise développée au fil de mes projets.",
      tabs: {
        experience: "expérience",
        education: "formation",
        skills: "compétences",
        certificates: "certifications",
      },
      sections: {
        experience: {
          title: "Expérience",
          description:
            "Un aperçu de mes stages professionnels et de l'expérience pratique acquise en génie logiciel, intelligence artificielle et science des données.",
        },
        education: {
          title: "Formation",
          description:
            "Mon parcours académique comprend un Master en Intelligence Artificielle ainsi qu'un diplôme d'ingénieure en génie logiciel et intégration des systèmes informatiques.",
        },
        skills: {
          title: "Compétences",
          description:
            "Un large éventail de compétences techniques développées tout au long de mon parcours d'ingénieure logiciel et IA.",
        },
        certificates: {
          title: "Certifications",
          description:
            "J'ai suivi plusieurs formations et obtenu diverses certifications pour renforcer mes compétences et mes connaissances.",
        },
      },
    },
    work: {
      title: "Derniers Projets",
      subtitle: "Découvrez quelques-uns de mes projets récents.",
      viewAll: "Voir tout",
      projectsTitle: "Projets",
      projectsSubtitle: "Découvrez l'ensemble de mes projets récents.",
    },
    projectDetail: {
      production: "Production",
      liveDemo: "Démo en direct",
      latestRelease: "Dernière version",
      codeOnGithub: "Code sur GitHub",
      screenshots: "Captures d'écran",
      demoVideo: "Vidéo de démonstration",
      overview: "Aperçu du projet",
      details: "Détails du projet",
      technologies: "Technologies",
      timeline: "Période",
      team: "Équipe",
      features: "Fonctionnalités",
    },
    contact: {
      eyebrow: "Contactez-moi",
      title: "Discutons ensemble",
      intro:
        "Je suis ouverte à de nouvelles opportunités. Si vous avez un projet en tête, besoin d'accompagnement ou souhaitez simplement échanger, n'hésitez pas à me contacter.",
      emailTitle: "E-mail",
      emailSubtitle: "Écrivez-moi par e-mail.",
      phoneTitle: "Téléphone",
      phoneSubtitle: "Appelez-moi.",
      addressTitle: "Adresse",
      form: {
        name: "Nom",
        email: "Email",
        subject: "Sujet",
        message: "Message",
        submit: "Envoyer via Gmail",
        submitting: "Envoi...",
        missingFields: "Veuillez remplir tous les champs.",
        missingReceiver: "L'adresse email du destinataire n'est pas configurée.",
        redirecting: "Redirection vers Gmail...",
      },
    },
    resumeModal: {
      title: "Télécharger mon CV",
      subtitle: "Veuillez choisir votre langue préférée :",
      english: "English",
      french: "Français",
    },
    footer: {
      rights: "Tous droits réservés.",
    },
    notFound: {
      code: "Erreur 404",
      title: "Page introuvable",
      description:
        "Désolé, la page que vous recherchez n'existe pas. Voici quelques liens utiles :",
      goBack: "Retour",
      home: "Accueil",
    },
  },
} as const;

const experienceFrMap: Record<
  string,
  Partial<Pick<ExperienceProps, "title" | "type" | "startedAt" | "endedAt" | "employment_type" | "overview" | "skills">> & {
    location?: string;
    companyName?: string;
  }
> = {
  "AI Developer|April 2026": {
    title: "Développeuse IA",
    type: "Sur site",
    startedAt: "Avril 2026",
    endedAt: "Septembre 2026",
    employment_type: "Stage de fin d'études",
    skills: [
      "Python",
      "NLP",
      "Traduction automatique",
      "Évaluation de LLM",
      "Agents IA",
      "Text-to-SQL",
      "LiteLLM",
      "n8n",
      "APIs REST",
      "Podman",
      "Déploiement Cloud",
    ],
    overview:
      "Contribution à la conception et au développement de plusieurs preuves de concept (POC) d'IA au sein de l'équipe innovation de BPCE SI, axées sur des cas d'usage concrets dans le secteur bancaire. Les projets clés comprenaient l'optimisation d'un système de traduction automatique sur site avec LibreTranslate, l'analyse des échecs d'un chatbot pour améliorer la précision de la base de connaissances, et le développement d'une plateforme Text-to-SQL basée sur des agents exploitant les schémas de bases de données et règles métier.",
  },
  "Mobile Developer|February 2025": {
    title: "Développeuse Mobile",
    type: "Hybride",
    startedAt: "Février 2025",
    endedAt: "Mai 2025",
    employment_type: "Stage de fin d'études",
    location: "Casablanca, Maroc",
    skills: ["Xcode", "Swift", "SwiftUI", "APIs REST", "Rasa"],
    overview:
      "Développement d'une application mobile iOS avec Swift et UIKit, conçue comme une démonstration interactive des solutions proposées par Adria Business & Technology. L'application simulait les processus bancaires clés — demande de chéquier, virements, gestion des cartes et comptes — permettant aux clients de visualiser leur futur produit avant le début du développement sur mesure.",
  },
  "IA Developer|May 2024": {
    title: "Développeuse IA",
    type: "Hybride",
    startedAt: "Mai 2024",
    endedAt: "Juillet 2024",
    employment_type: "Stage de fin d'année",
    location: "Marrakech, Maroc",
    overview:
      "Développement d'une plateforme avec Django proposant trois fonctionnalités principales : la génération de mots-clés et d'expressions pertinents pour un sujet donné avec leur intention et volume de recherche, l'analyse de pages web pour évaluer leur conformité aux règles SEO, et la génération de méta-descriptions pour différents contenus.",
  },
  "Intern in Oceanographic Data Management|July 2023": {
    title: "Stagiaire en gestion des données océanographiques",
    companyName: "Institut National de Recherche Halieutique (INRH)",
    location: "Tanger, Maroc",
    type: "Sur site",
    startedAt: "Juillet 2023",
    endedAt: "Août 2023",
    employment_type: "Stage d'observation et d'application",
    skills: [
      "SQL",
      "PL/SQL",
      "Matlab",
      "Python",
      "Power BI",
      "Gestion de bases de données",
      "Analyse de données",
      "Qualité et intégrité des données",
    ],
    overview:
      "Contribution à la gestion, au traitement et à l'analyse des données océanographiques à l'INRH de Tanger. Participation à la mise en place et à l'optimisation des processus de gestion de bases de données, garantie de la qualité et de l'intégrité des données, et appui à la visualisation et à l'analyse de données scientifiques.",
  },
};

export function getTranslatedExperience(
  exp: ExperienceProps,
  lang: Language
): ExperienceProps {
  if (lang === "en") return exp;
  const key = `${exp.title}|${exp.startedAt}`;
  const tr = experienceFrMap[key];
  if (!tr) return exp;
  return {
    ...exp,
    title: tr.title ?? exp.title,
    type: tr.type ?? exp.type,
    startedAt: tr.startedAt ?? exp.startedAt,
    endedAt: tr.endedAt ?? exp.endedAt,
    employment_type: tr.employment_type ?? exp.employment_type,
    skills: tr.skills ?? exp.skills,
    overview: tr.overview ?? exp.overview,
    company: {
      ...exp.company,
      name: tr.companyName ?? exp.company?.name,
      location: tr.location ?? exp.company?.location,
    },
  };
}

const educationFrMap: Record<
  string,
  Partial<Pick<EducationProps, "title" | "type">> & {
    schoolName?: string;
    university?: string;
  }
> = {
  "Artificial Intelligence|2025": {
    title: "Intelligence Artificielle",
    type: "Master",
    schoolName: "Faculté Jean Perrin",
    university: "Université d'Artois",
  },
  "Software Engineering and Computer Systems Integration|2022": {
    title: "Génie Logiciel et Intégration des Systèmes Informatiques",
    type: "Cycle d'Ingénieur",
    schoolName: "Faculté des Sciences et Techniques",
    university: "Université Hassan II",
  },
  "Mathematics, Computer Science, Physics and Chemistry|2020": {
    title: "Mathématiques, Informatique, Physique et Chimie",
    type: "Diplôme d'Études Universitaires en Sciences et Techniques (DEUST)",
    schoolName: "Faculté des Sciences et Techniques",
    university: "Université Cadi Ayyad",
  },
  "Physical Sciences, French option|2019": {
    title: "Sciences Physiques, option Français",
    type: "Baccalauréat Sciences Physiques",
    schoolName: "Lycée Al Khawarizmi",
  },
};

export function getTranslatedEducation(
  edu: EducationProps,
  lang: Language
): EducationProps {
  if (lang === "en") return edu;
  const key = `${edu.title}|${edu.startedAt}`;
  const tr = educationFrMap[key];
  if (!tr) return edu;
  return {
    ...edu,
    title: tr.title ?? edu.title,
    type: tr.type ?? edu.type,
    school: {
      ...edu.school,
      name: tr.schoolName ?? edu.school?.name,
      university: tr.university ?? edu.school?.university,
    },
  };
}

const certificateFrMap: Record<
  string,
  Partial<Pick<CertificateProps, "title" | "issuedAt">>
> = {
  "Big Data Processing Tools: Apache Hadoop and Apache Spark": {
    title: "Outils Big Data : Apache Hadoop et Apache Spark",
    issuedAt: "Fév 2023",
  },
  "CCNAv7: Introduction to Networks": {
    title: "CCNAv7 : Introduction aux réseaux",
    issuedAt: "Fév 2023",
  },
  "Proficiency Achievement Certificate": {
    title: "Certificat de maîtrise linguistique",
    issuedAt: "Nov 2024",
  },
  "TCF C1": {
    title: "TCF C1",
    issuedAt: "Jan 2024",
  },
};

export function getTranslatedCertificate(
  cert: CertificateProps,
  lang: Language
): CertificateProps {
  if (lang === "en") return cert;
  const tr = certificateFrMap[cert.title];
  if (!tr) return cert;
  return {
    ...cert,
    title: tr.title ?? cert.title,
    issuedAt: tr.issuedAt ?? cert.issuedAt,
  };
}

const projectFrMap: Record<
  string,
  {
    title?: string;
    excerpt?: string;
    overview?: string;
    category?: string;
    features?: string[];
    timeline?: { start: string; end: string };
    teamRole?: string;
  }
> = {
  "adria-e-banking-application": {
    title: "Adria E-Banking : Application Bancaire Digitale Modulaire",
    excerpt:
      "Une application de démonstration interactive conçue pour présenter des solutions bancaires digitales personnalisables via des microservices et une assistance intelligente.",
    overview:
      "Dans un environnement bancaire en constante évolution, Adria — entreprise spécialisée dans les solutions digitales pour les banques — vise à fournir des plateformes personnalisées et sécurisées. Le projet Adria E-Banking répond à la complexité d'adapter des modules bancaires génériques aux besoins spécifiques de chaque client. Il sert d'application de démonstration interactive permettant aux banques de visualiser leurs futures solutions avant le déploiement final. Basée sur une architecture microservices avec Spring Boot côté backend et UIKit côté iOS, la plateforme garantit performance, sécurité (HTTPS, authentification forte, gestion fine des permissions, traçabilité) et intègre un chatbot propulsé par l'IA (Rasa) pour assister les utilisateurs.",
    category: "Application Bancaire Digitale",
    timeline: { start: "Fév 2025", end: "Juin 2025" },
    features: [
      "Architecture backend en microservices pour la modularité et la scalabilité.",
      "Authentification sécurisée et communications chiffrées via HTTPS.",
      "Gestion fine des accès et autorisations pour les utilisateurs et rôles.",
      "Système complet de journalisation assurant la traçabilité des événements.",
      "Chatbot IA intégré pour l'assistance intelligente aux utilisateurs.",
      "Développement iOS natif garantissant performance et fluidité.",
      "Mode démonstration interactif permettant aux banques de personnaliser et visualiser leur plateforme.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "seo-ai-semantic-ranking": {
    title:
      "Traitement sémantique de données pour le SEO par IA afin d'améliorer le classement web",
    excerpt:
      "Plateforme développée avec Django pour optimiser le référencement SEO grâce à la génération de mots-clés par IA, l'audit SEO et la génération de méta-descriptions.",
    overview:
      "Ce projet, réalisé lors d'un stage chez Zum Web, vise à optimiser le positionnement des pages web grâce à l'intelligence artificielle. Il intègre trois fonctionnalités majeures : la génération de mots-clés pertinents avec leur intention de recherche et volume estimé via BERT et Pytrends ; l'audit de conformité SEO des pages web avec BeautifulSoup ; et la génération automatique de méta-descriptions à l'aide de GPT-2.",
    category: "Plateforme Web IA",
    timeline: { start: "Mai 2024", end: "Juillet 2024" },
    features: [
      "Génération de mots-clés à partir de l'entrée utilisateur via Google Suggest API et BERT.",
      "Classification de l'intention de recherche (informationnelle, transactionnelle, navigationnelle).",
      "Estimation du volume de recherche des mots-clés avec Pytrends.",
      "Audit SEO complet des pages web : balises, structure du contenu et accessibilité.",
      "Génération de méta-descriptions à l'aide d'un modèle GPT-2 affiné.",
      "Interface web intuitive et responsive avec recommandations SEO visuelles.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "rental-car-app": {
    title: "Application de Location de Voitures",
    excerpt:
      "Application mobile permettant aux propriétaires de créer leurs agences, ajouter des véhicules et aux utilisateurs de rechercher, réserver et contacter les propriétaires.",
    overview:
      "Rental Car App est une plateforme de location de véhicules où les propriétaires peuvent créer leur agence et publier des voitures. Les utilisateurs peuvent parcourir les agences, filtrer les véhicules selon divers critères, demander des réservations et échanger en temps réel avec les propriétaires. Développée avec NestJS, React Native (Expo), PostgreSQL, Firebase pour les notifications et WebSocket pour la messagerie instantanée.",
    category: "Application Mobile",
    timeline: { start: "Déc 2024", end: "Jan 2025" },
    features: [
      "Création d'agences et ajout de véhicules par les propriétaires.",
      "Consultation des agences et de leurs catalogues de voitures.",
      "Prise de contact directe avec les propriétaires.",
      "Demande de réservation de véhicules directement dans l'application.",
      "Système avancé de recherche et de filtrage multicritères.",
      "Messagerie en temps réel via WebSocket.",
      "Notifications push avec Firebase.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "fitnest-app": {
    title: "FitNest App",
    excerpt:
      "Application mobile pour découvrir, rejoindre et organiser des événements sportifs, intégrant géolocalisation, suivi santé et interactions sociales.",
    overview:
      "FitNest App est une application de sport et de bien-être conçue pour aider les utilisateurs à trouver et rejoindre des événements sportifs selon leur localisation et leurs préférences. Elle offre des profils personnalisés, des recommandations géolocalisées via PostGIS, un tableau de bord personnel, un suivi bien-être (sommeil, nutrition, stress) et des fonctionnalités sociales. Backend Spring Boot, frontend Flutter.",
    category: "Application Mobile",
    timeline: { start: "Oct 2024", end: "Déc 2024" },
    features: [
      "Recherche et participation aux événements sportifs selon la localisation et les préférences.",
      "Création et personnalisation du profil utilisateur.",
      "Géolocalisation avancée avec PostGIS pour recommander des événements à proximité.",
      "Tableau de bord personnel avec historique et suggestions sur mesure.",
      "Suivi santé et bien-être : sommeil, nutrition et gestion du stress.",
      "Création et gestion d'événements sportifs.",
      "Interactions sociales : groupes sportifs locaux et partage d'expériences.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "ecommerce-java-ee": {
    title: "Site E-commerce",
    excerpt:
      "Application web e-commerce développée avec Java EE permettant la gestion des stocks et des commandes.",
    overview:
      "Application web e-commerce conçue avec Java EE, Servlets, JSP et MySQL. Elle permet aux commerçants de gérer leur catalogue et leurs stocks, et aux clients de parcourir les produits, ajuster leur panier et valider leurs commandes en ligne.",
    category: "Application Web",
    timeline: { start: "Avr 2024", end: "Avr 2024" },
    features: [
      "Gestion des stocks : ajout, modification et suppression de produits.",
      "Liste et recherche de produits par nom ou catégorie.",
      "Ajout au panier avec ajustement des quantités.",
      "Passage et validation de commande avec coordonnées client.",
      "Récapitulatif détaillé de commande et calcul du total.",
      "Interface claire et responsive.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "centralization-and-classification-of-chicago-city-traffic": {
    title: "Centralisation et Classification du Trafic de la Ville de Chicago",
    excerpt:
      "Portail web d'analyse et de visualisation de la centralité du trafic à Chicago, réalisé dans le cadre de l'atelier Technologies Objet/IoT.",
    overview:
      "Ce portail web propose une analyse dynamique du trafic urbain à Chicago à l'aide d'algorithmes de clustering (AGNES, K-means), de recherche de plus court chemin (A*) et de cartes interactives Leaflet.js. Les utilisateurs peuvent filtrer les flux de trafic par créneaux horaires et identifier les axes centraux et zones de congestion.",
    category: "Portail Web",
    timeline: { start: "Fév 2024", end: "Mar 2024" },
    features: [
      "Visualisation cartographique interactive avec zoom et navigation détaillée.",
      "Filtres temporels avancés (année, mois, jour, créneau horaire).",
      "Clusters colorés mettant en évidence les zones de congestion ou de fluidité.",
      "Points interactifs affichant les indicateurs de centralité et de flux.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "busway-ticket-chatbot": {
    title: "Chatbot de Réservation de Billets Busway",
    excerpt:
      "Application web innovante de réservation de billets Busway utilisant Neo4j pour gérer les relations complexes et un chatbot AIML.",
    overview:
      "Développée lors de l'atelier Technologies Objet/IoT, cette application facilite la réservation de billets Busway grâce à une base orientée graphe Neo4j modélisant trajets, arrêts, bus et conducteurs, couplée à un chatbot conversationnel AIML permettant de réserver et d'obtenir des informations de voyage de manière interactive.",
    category: "Application Web & Desktop",
    timeline: { start: "Fév 2024", end: "Mar 2024" },
    features: [
      "Visualisation des trajets disponibles avec horaires de départ et d'arrivée.",
      "Système de réservation de billets en ligne disponible 24h/24.",
      "Gestion dynamique des relations bus, conducteurs et stations sous Neo4j.",
      "Chatbot conversationnel AIML pour réserver et guider les voyageurs.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "G-PAIE-payroll-management-platform": {
    title: "G-PAIE · Plateforme de Gestion de la Paie",
    excerpt:
      "Application web full-stack de gestion des processus de paie en entreprise avec PHP, Bootstrap et MySQL.",
    overview:
      "Application web full-stack développée pour automatiser et centraliser la gestion des employés, des congés et des bulletins de paie au sein d'une organisation, avec export PDF et Excel.",
    category: "Application Web",
    timeline: { start: "Mai 2023", end: "Juin 2023" },
    features: [
      "Authentification et gestion des rôles pour un accès sécurisé.",
      "Gestion des profils employés, congés et informations salariales.",
      "Calcul automatisé de la paie, des cotisations et génération de bulletins PDF/Excel.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "checkers-game": {
    title: "Jeu de Dames (Checkers)",
    excerpt:
      "Jeu de dames desktop développé en C avec GTK+ offrant une interface graphique soignée et plusieurs niveaux d'IA.",
    overview:
      "Jeu de dames complet développé en langage C avec la bibliothèque graphique GTK+, proposant des modes joueur contre joueur, joueur contre IA avec différents niveaux de difficulté, ainsi qu'un mode IA contre IA.",
    category: "Jeu Desktop",
    timeline: { start: "Mar 2023", end: "Mai 2023" },
    features: [
      "Règles classiques du jeu de dames avec interface graphique GTK+.",
      "Mode solo contre une intelligence artificielle.",
      "Mode deux joueurs en local.",
      "Plusieurs niveaux de difficulté pour l'IA.",
      "Mode démonstration IA vs IA.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "interface-builder-app": {
    title: "Interface Builder",
    excerpt:
      "Application desktop permettant de concevoir des interfaces graphiques avec GTK+ et de générer des mises en page XML.",
    overview:
      "Interface Builder est une application desktop en C et GTK+ permettant de concevoir visuellement des interfaces graphiques en ajoutant, modifiant et organisant des widgets (boutons, champs de saisie, conteneurs). La hiérarchie est exportée au format XML et peut être réouverte et modifiée à tout moment.",
    category: "Application Desktop",
    timeline: { start: "Mai 2024", end: "Juin 2024" },
    features: [
      "Ajout de widgets (boutons, champs texte, conteneurs, etc.) à l'interface.",
      "Modification des propriétés (taille, position, style).",
      "Gestion et affichage de la hiérarchie parent-enfant des composants.",
      "Prévisualisation en temps réel de l'interface conçue.",
      "Sauvegarde et réouverture des interfaces au format XML.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "rental-car-management-app": {
    title: "Application de Gestion de Location de Voitures",
    excerpt:
      "Application desktop de gestion de location de voitures développée en Java et Swing.",
    overview:
      "Application desktop réalisée en Java avec Swing pour gérer le parc automobile, les fiches clients, les recherches multicritères et les retours de véhicules après location.",
    category: "Application Desktop",
    timeline: { start: "Déc 2023", end: "Déc 2023" },
    features: [
      "Ajout et suppression de véhicules dans le parc de location.",
      "Gestion des clients et ajout de nouveaux dossiers.",
      "Recherche multicritères (marque, tarif, année).",
      "Gestion des retours de véhicules en fin de location.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "sudoku-game-gtk": {
    title: "Jeu de Sudoku",
    excerpt:
      "Application de jeu et résolution de Sudoku en C++ et GTK+ avec génération aléatoire de grilles et aide interactive.",
    overview:
      "Application desktop en C++ avec GTK+ permettant de jouer à des grilles de Sudoku générées aléatoirement selon trois niveaux de difficulté, avec sauvegarde de partie, indices interactifs et résolution automatique.",
    category: "Application Desktop",
    timeline: { start: "Mar 2024", end: "Mar 2024" },
    features: [
      "Trois niveaux de difficulté : Facile, Moyen, Difficile.",
      "Génération aléatoire de grilles de Sudoku valides.",
      "Sauvegarde et reprise de partie.",
      "Système d'indices pour aider le joueur.",
      "Résolution automatique de la grille pour vérification.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
  "tic-tac-toe-game": {
    title: "Jeu Morpion (Tic-Tac-Toe)",
    excerpt:
      "Jeu de Morpion desktop développé en Java et JavaFX avec algorithme Minimax.",
    overview:
      "Jeu de Morpion développé en Java et JavaFX intégrant l'algorithme Minimax pour un adversaire IA optimal, ainsi qu'un mode deux joueurs en local.",
    category: "Jeu Desktop",
    timeline: { start: "Mar 2023", end: "Mai 2023" },
    features: [
      "Interface graphique moderne réalisée avec JavaFX et CSS.",
      "Mode solo contre une IA basée sur l'algorithme Minimax.",
      "Mode deux joueurs en local.",
    ],
    teamRole: "Élève ingénieure en génie logiciel à la FST Mohammedia - UH2C",
  },
};

export function getTranslatedProject(
  project: ProjectProps,
  lang: Language
): ProjectProps {
  if (lang === "en") return project;
  const tr = projectFrMap[project.slug];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title ?? project.title,
    excerpt: tr.excerpt ?? project.excerpt,
    overview: tr.overview ?? project.overview,
    category: tr.category ?? project.category,
    features: tr.features ?? project.features,
    timeline: tr.timeline ?? project.timeline,
    team: project.team.map((member) => ({
      ...member,
      role: tr.teamRole ?? member.role,
    })) as ProjectProps["team"],
  };
}
