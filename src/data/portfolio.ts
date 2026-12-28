/**
 * Fichier centralisé contenant toutes les informations bilingues (FR / EN) du portfolio.
 * Vous pouvez modifier vos textes, ajouter vos liens ou de nouveaux projets directement ici.
 */

export type Locale = 'fr' | 'en';

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface ProjectItem {
  id: 'ilham-collection' | 'color4you' | 'easycoloc';
  title: string;
  category: string;
  subtitle: string;
  year: string;
  summary: string;
  context: string;
  role: string;
  technologies: string[];
  result: string;
  highlights: string[];
  /** Renseignez vos liens exacts si vous souhaitez les afficher dans la fiche du projet */
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  missions: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
}

export interface PortfolioLocaleData {
  pageTitle: string;
  skipToContent: string;
  nav: {
    about: string;
    skills: string;
    projects: string;
    experiences: string;
    education: string;
    contact: string;
    downloadCv: string;
    lightMode: string;
    darkMode: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    langSwitchLabel: string;
  };
  hero: {
    kicker: string;
    lead: string;
    ctaProjects: string;
    ctaContact: string;
    ctaCv: string;
    dossierTitle: string;
    dossierSubtitle: string;
    dossierRows: Array<{ label: string; value: string }>;
    facts: Array<{ label: string; value: string }>;
  };
  about: {
    index: string;
    heading: string;
    paragraphs: string[];
    cvButton: string;
  };
  skills: {
    index: string;
    heading: string;
    categories: SkillCategory[];
    softSkillsHeading: string;
    softSkills: string[];
    languagesHeading: string;
    languages: LanguageItem[];
  };
  projects: {
    index: string;
    heading: string;
    hint: string;
    featuredLabel: string;
    viewDetails: string;
    items: ProjectItem[];
    modal: {
      kickerPrefix: string;
      closeAria: string;
      close: string;
      contextLabel: string;
      roleLabel: string;
      highlightsLabel: string;
      techLabel: string;
      resultLabel: string;
      sourceCode: string;
      liveDemo: string;
      discussProject: string;
      mailSubjectPrefix: string;
    };
  };
  experiences: {
    index: string;
    heading: string;
    items: ExperienceItem[];
  };
  education: {
    index: string;
    heading: string;
    certIndex: string;
    certHeading: string;
    items: EducationItem[];
    certifications: CertificationItem[];
  };
  contact: {
    index: string;
    heading: string;
    lead: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    copy: string;
    copied: string;
    copyEmailAria: string;
    copyPhoneAria: string;
    copyLinkedinAria: string;
    copyGithubAria: string;
    downloadCv: string;
    viewPdf: string;
    form: {
      heading: string;
      hint: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      recipientLabel: string;
      errorRequired: string;
      errorEmail: string;
      draftReady: string;
      copyMessage: string;
      mailSubjectFallback: string;
      nameLine: string;
      emailLine: string;
    };
  };
  footer: {
    rights: string;
    downloadCv: string;
    backToTop: string;
  };
}

export const SHARED_PROFILE = {
  fullName: 'Ilham Elharchaouy',
  cvUrl: '/assets/aistudio/ILHAM_ELHARCHAOUY_cvv__1__d5a01729.pdf',
  cvDownloadName: 'CV_Ilham_Elharchaouy.pdf',
  contact: {
    email: 'elharchaouyilham249@gmail.com',
    phoneDisplay: '+212 6 38 13 32 10',
    phoneHref: '+212638133210',
    linkedinHandle: 'ilham elharchaouy',
    /** Ajoutez votre URL complète LinkedIn si vous souhaitez activer la redirection directe */
    linkedinUrl: '',
    githubHandle: 'ilham elharchaouy',
    /** Ajoutez votre URL complète GitHub si vous souhaitez activer la redirection directe */
    githubUrl: '',
  },
};

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioLocaleData> = {
  fr: {
    pageTitle: 'Ilham Elharchaouy — Développeuse Full Stack & ServiceNow',
    skipToContent: 'Aller au contenu principal',
    nav: {
      about: 'À propos',
      skills: 'Compétences',
      projects: 'Projets',
      experiences: 'Expériences',
      education: 'Formation',
      contact: 'Me contacter',
      downloadCv: 'Télécharger mon CV',
      lightMode: 'Activer le mode clair',
      darkMode: 'Activer le mode sombre',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      mainNavLabel: 'Navigation principale',
      mobileNavLabel: 'Navigation mobile',
      langSwitchLabel: 'Choisir la langue',
    },
    hero: {
      kicker: 'Développeuse Full Stack · Java, Spring Boot, Angular & ServiceNow',
      lead: 'En formation Full Stack spécialisée Java & Angular à YOUCODE-UM6P et certifiée ServiceNow CSA, je conçois des applications web structurées, accessibles et adaptées aux besoins métiers.',
      ctaProjects: 'Voir mes projets',
      ctaContact: 'Me contacter',
      ctaCv: 'Télécharger mon CV',
      dossierTitle: 'Profil synthétique',
      dossierSubtitle: 'Informations clés du parcours',
      dossierRows: [
        { label: 'Localisation', value: 'Youssoufia, Maroc' },
        { label: 'Formation', value: 'YOUCODE-UM6P · Java & Angular' },
        { label: 'Plateforme', value: 'ServiceNow (CSA, CMDB, CSDM)' },
        { label: 'Stack web', value: 'Spring Boot · Laravel · MySQL · PostgreSQL' },
        { label: 'Exploration IA', value: 'Spring AI · LangChain · RAG · MCP' },
      ],
      facts: [
        { label: 'Localisation', value: 'Youssoufia, Maroc' },
        { label: 'Formation actuelle', value: 'YOUCODE-UM6P · Java Angular' },
        { label: 'Certification clé', value: 'ServiceNow CSA' },
        { label: 'Langues', value: 'Arabe · Français B2 · Anglais A2' },
      ],
    },
    about: {
      index: '01. À propos',
      heading: 'Un parcours orienté conception web et systèmes d’information',
      paragraphs: [
        'Titulaire d’un Brevet de Technicien Supérieur en Développement des Systèmes d’Information à Casablanca, je poursuis actuellement ma formation de Développeuse Web Full Stack (spécialité Java & Angular) à YOUCODE-UM6P sur le campus de Youssoufia.',
        'Au fil de mes stages et de mon expérience sur la plateforme ServiceNow chez UX4MATION, j’ai développé une approche rigoureuse de la conception logicielle : analyse des besoins, modélisation de bases de données, gestion des rôles utilisateurs et soin apporté à l’ergonomie sur ordinateur comme sur mobile.',
        'J’explore également les technologies d’intelligence artificielle générative appliquées au développement d’entreprise — notamment Spring AI, LangChain, les architectures RAG et le protocole MCP — afin de concevoir des applications web modernes, fiables et utiles.',
      ],
      cvButton: 'Télécharger mon CV complet (PDF)',
    },
    skills: {
      index: '02. Compétences',
      heading: 'Socle technique, outils et savoir-être',
      categories: [
        {
          title: 'Langages de programmation',
          items: ['Java', 'JavaScript', 'PHP', 'C'],
        },
        {
          title: 'Front-end & Back-end',
          items: ['HTML5', 'CSS3', 'Blade'],
        },
        {
          title: 'Frameworks & Bibliothèques',
          items: ['Spring Boot', 'Spring Framework', 'Laravel', 'Tailwind CSS', 'Bootstrap', 'Spring AI', 'LangChain'],
        },
        {
          title: 'Bases de données',
          items: ['MySQL', 'PostgreSQL', 'SQL Server', 'pgvector'],
        },
        {
          title: 'IA & Generative AI',
          items: [
            'Large Language Models (LLM)',
            'Prompt Engineering',
            'RAG (Retrieval-Augmented Generation)',
            'Agentic RAG',
            'Semantic Search',
            'Embeddings',
            'AI Agents',
            'Tool Calling',
            'Function Calling',
            'ChatClient',
            'MCP (Model Context Protocol)',
            'MCP Server/Client',
            'LLM API Integration',
            'AI-powered Business Applications',
          ],
        },
        {
          title: 'Conception & Méthodologies',
          items: ['UML', 'Merise', 'Gestion de projet'],
        },
        {
          title: 'Outils & Environnements',
          items: ['Git', 'GitHub', 'Postman', 'Maven', 'Figma', 'Canva', 'Trello'],
        },
      ],
      softSkillsHeading: 'Compétences transversales',
      softSkills: ['Esprit d’équipe', 'Respect du temps', 'Gestion du stress', 'Adaptabilité'],
      languagesHeading: 'Langues',
      languages: [
        { name: 'Arabe', level: 'Maternelle' },
        { name: 'Français', level: 'Avancée (B2)' },
        { name: 'Anglais', level: 'Professionnelle (A2)' },
      ],
    },
    projects: {
      index: '03. Projets réalisés',
      heading: 'Applications conçues dans le cadre de YouCode',
      hint: 'Sélectionnez un projet pour explorer son architecture et ses détails.',
      featuredLabel: 'Projet mis en avant',
      viewDetails: 'Voir les détails',
      items: [
        {
          id: 'ilham-collection',
          title: 'IlhamCollection',
          category: 'Plateforme web · Catalogue & réservation',
          subtitle: 'Application web de location de caftans & accessoires de mariage',
          year: '2026',
          summary:
            'Site de location doté d’un catalogue structuré, de filtres de recherche et d’un parcours de réservation pensé pour ordinateur et mobile.',
          context:
            'Projet réalisé dans le cadre de ma formation à YouCode afin de proposer une plateforme en ligne dédiée à la présentation et à la location de caftans et d’accessoires de mariage.',
          role: 'Développeuse Full Stack — conception de l’architecture, développement du catalogue, des filtres et du parcours de réservation.',
          technologies: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
          result:
            'Mise en ligne d’une application web dotée d’un catalogue structuré, de filtres de recherche et d’un système de réservation, avec une interface soignée, responsive et adaptée à la navigation mobile.',
          highlights: [
            'Catalogue complet de caftans et d’accessoires de mariage',
            'Système de filtres et parcours de réservation intégré',
            'Interface élégante, responsive et adaptée au mobile',
          ],
        },
        {
          id: 'color4you',
          title: 'Color4You',
          category: 'Application de gestion · Bibliothèque',
          subtitle: 'Application web de gestion de bibliothèque',
          year: '2026',
          summary:
            'Centralisation des usagers, du catalogue, des réservations et des séances dans une interface d’administration claire.',
          context:
            'Projet réalisé à YouCode pour centraliser et simplifier la gestion quotidienne d’une bibliothèque et de ses usagers.',
          role: 'Développeuse Full Stack — modélisation des données, développement des fonctionnalités de gestion et de l’interface utilisateur.',
          technologies: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
          result:
            'Application web permettant de gérer de manière structurée les utilisateurs, le catalogue, les réservations et les séances.',
          highlights: [
            'Gestion structurée des utilisateurs et du catalogue',
            'Suivi des réservations et planification des séances',
            'Interface claire pensée pour une utilisation quotidienne',
          ],
        },
        {
          id: 'easycoloc',
          title: 'EasyColoc',
          category: 'Application collaborative · Colocation',
          subtitle: 'Application web de gestion de colocation',
          year: '2026',
          summary:
            'Organisation des membres, invitations et dépenses partagées avec authentification et rôles Administrateur / Utilisateur.',
          context:
            'Projet développé dans le cadre de YouCode pour faciliter la coordination entre colocataires au quotidien.',
          role: 'Développeuse Full Stack — authentification, gestion des rôles, suivi des membres et des dépenses partagées.',
          technologies: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS', 'JavaScript'],
          result:
            'Plateforme opérationnelle incluant la gestion des membres, des invitations et des dépenses partagées, sécurisée par authentification et distinction des rôles Administrateur et Utilisateur.',
          highlights: [
            'Gestion des membres et système d’invitations',
            'Suivi et répartition des dépenses partagées',
            'Authentification et rôles Administrateur / Utilisateur',
          ],
        },
      ],
      modal: {
        kickerPrefix: 'Projet YouCode',
        closeAria: 'Fermer les détails du projet',
        close: 'Fermer',
        contextLabel: 'Contexte et objectif',
        roleLabel: 'Mon rôle',
        highlightsLabel: 'Points fonctionnels',
        techLabel: 'Technologies utilisées',
        resultLabel: 'Résultat',
        sourceCode: 'Code source',
        liveDemo: 'Voir la démo',
        discussProject: 'Discuter de ce projet',
        mailSubjectPrefix: 'À propos du projet',
      },
    },
    experiences: {
      index: '04. Expériences professionnelles et stages',
      heading: 'Parcours en entreprise',
      items: [
        {
          id: 'ux4mation',
          role: 'ServiceNow Developer',
          company: 'UX4MATION',
          period: '11/2025 – 11/2026',
          missions: [
            'Administration et configuration de la plateforme ServiceNow.',
            'Application des concepts fondamentaux de l’ITSM.',
            'Prise en main de la CMDB et du modèle de données CSDM.',
            'Obtention de la certification ServiceNow Certified System Administrator (CSA).',
          ],
        },
        {
          id: 'color4you-stage',
          role: 'Stage PFA',
          company: 'Color4you',
          period: '05/2026 – 07/2026',
          location: 'Casablanca',
          missions: [
            'Analyse des besoins fonctionnels et conception de la solution adaptée.',
            'Développement des modules de gestion des produits, catégories, réservations et utilisateurs.',
            'Mise en place d’une gestion des rôles et d’espaces dédiés aux différents profils utilisateurs.',
            'Conception d’une interface responsive et intuitive reliée à la base de données.',
          ],
        },
        {
          id: 'babess-industries',
          role: 'Stage PFE',
          company: 'Babess Industries',
          period: '06/2024 – 07/2024',
          location: 'Rabat',
          missions: [
            'Conception et développement d’un site vitrine présentant les activités et services de l’entreprise.',
            'Réalisation d’une interface responsive et interactive avec HTML, CSS, Bootstrap et JavaScript.',
            'Intégration d’un formulaire de contact pour recueillir les demandes des visiteurs.',
            'Amélioration de l’ergonomie, de la navigation et de la lisibilité globale du site.',
          ],
        },
        {
          id: 'ste-maroc',
          role: 'Stage PFA',
          company: 'STE Maroc Ingénierie et Technologies Industrielles',
          period: '08/2023 – 09/2023',
          location: 'Safi',
          missions: [
            'Analyse des besoins de l’entreprise et participation à la conception de son site web.',
            'Développement des pages de présentation de l’entreprise, de ses activités et de ses services.',
            'Création d’une interface claire et compatible multi-supports en HTML, CSS, Bootstrap et JavaScript.',
            'Organisation et intégration du contenu pour valoriser les informations professionnelles.',
          ],
        },
      ],
    },
    education: {
      index: '05. Formation',
      heading: 'Parcours académique',
      certIndex: 'Certifications',
      certHeading: 'Certifications obtenues',
      items: [
        {
          degree: 'Développeuse Web Full Stack — Spécialité Java Angular',
          institution: 'YOUCODE-UM6P · Campus Youssoufia',
          period: '2025 – En cours',
          location: 'Youssoufia',
        },
        {
          degree: 'Technicienne Supérieure en Développement des Systèmes d’Information (BTS)',
          institution: 'Brevet de Technicien Supérieur',
          period: '2022 – 2024',
          location: 'Casablanca',
        },
        {
          degree: 'Baccalauréat en Sciences et Technologies Électriques',
          institution: 'Lycée Ibno Mandour',
          period: '2022',
          location: 'Casablanca',
        },
      ],
      certifications: [
        { title: 'ServiceNow Certified System Administrator (CSA)', issuer: 'ServiceNow', domain: 'ServiceNow' },
        { title: 'Micro-Certification — CMDB Fundamentals', issuer: 'ServiceNow', domain: 'ServiceNow' },
        { title: 'Micro-Certification — CSDM (Common Service Data Model)', issuer: 'ServiceNow', domain: 'ServiceNow' },
        { title: 'Certificat en Intelligence Artificielle', issuer: 'Université d’Helsinki', domain: 'Intelligence Artificielle' },
        { title: 'Certificat en PHP & MySQL', issuer: 'Udemy', domain: 'Développement & Bases de données' },
        { title: 'Certificat en HTML & CSS', issuer: 'Udemy', domain: 'Développement & Bases de données' },
        { title: 'Certificat SQL Island', issuer: 'SQL Island', domain: 'Développement & Bases de données' },
        { title: 'Certificat en Amazon CEO', issuer: 'Udemy', domain: 'Gestion' },
      ],
    },
    contact: {
      index: '06. Contact',
      heading: 'Échanger sur une opportunité',
      lead: 'Vous recrutez pour un stage, une alternance ou une première expérience en développement Full Stack ou ServiceNow ? N’hésitez pas à me contacter directement.',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      copy: 'Copier',
      copied: 'Copié',
      copyEmailAria: "Copier l'adresse e-mail",
      copyPhoneAria: 'Copier le numéro de téléphone',
      copyLinkedinAria: 'Copier le nom LinkedIn',
      copyGithubAria: 'Copier le nom GitHub',
      downloadCv: 'Télécharger mon CV',
      viewPdf: 'Consulter le PDF',
      form: {
        heading: 'Envoyer un message',
        hint: 'Ce formulaire prépare un e-mail pré-rempli dans votre messagerie habituelle.',
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom',
        emailLabel: 'Votre e-mail',
        emailPlaceholder: 'prenom.nom@entreprise.com',
        subjectLabel: 'Objet',
        subjectPlaceholder: 'Proposition d’entretien, stage, projet…',
        messageLabel: 'Message',
        messagePlaceholder: 'Décrivez brièvement le poste, la mission ou le contexte de votre prise de contact.',
        submit: 'Préparer l’e-mail',
        recipientLabel: 'Destinataire',
        errorRequired: 'Merci de renseigner votre nom, votre e-mail et votre message.',
        errorEmail: 'Merci de saisir une adresse e-mail valide.',
        draftReady:
          'Brouillon prêt pour votre messagerie. Si elle ne s’est pas ouverte, vous pouvez copier le message ci-contre.',
        copyMessage: 'Copier le message',
        mailSubjectFallback: 'Contact portfolio',
        nameLine: 'Nom',
        emailLine: 'E-mail',
      },
    },
    footer: {
      rights: 'Tous droits réservés.',
      downloadCv: 'Télécharger le CV',
      backToTop: 'Haut de page',
    },
  },

  en: {
    pageTitle: 'Ilham Elharchaouy — Full Stack & ServiceNow Developer',
    skipToContent: 'Skip to main content',
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experiences: 'Experience',
      education: 'Education',
      contact: 'Contact me',
      downloadCv: 'Download CV',
      lightMode: 'Switch to light mode',
      darkMode: 'Switch to dark mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
      langSwitchLabel: 'Choose language',
    },
    hero: {
      kicker: 'Full Stack Developer · Java, Spring Boot, Angular & ServiceNow',
      lead: 'Currently specializing in Full Stack Java & Angular development at YOUCODE-UM6P and certified as a ServiceNow CSA, I build structured, accessible web applications tailored to business needs.',
      ctaProjects: 'View projects',
      ctaContact: 'Contact me',
      ctaCv: 'Download CV',
      dossierTitle: 'Profile Overview',
      dossierSubtitle: 'Key background highlights',
      dossierRows: [
        { label: 'Location', value: 'Youssoufia, Morocco' },
        { label: 'Education', value: 'YOUCODE-UM6P · Java & Angular' },
        { label: 'Platform', value: 'ServiceNow (CSA, CMDB, CSDM)' },
        { label: 'Web stack', value: 'Spring Boot · Laravel · MySQL · PostgreSQL' },
        { label: 'AI exploration', value: 'Spring AI · LangChain · RAG · MCP' },
      ],
      facts: [
        { label: 'Location', value: 'Youssoufia, Morocco' },
        { label: 'Current program', value: 'YOUCODE-UM6P · Java Angular' },
        { label: 'Key certification', value: 'ServiceNow CSA' },
        { label: 'Languages', value: 'Arabic · French B2 · English A2' },
      ],
    },
    about: {
      index: '01. About',
      heading: 'A background focused on web engineering and information systems',
      paragraphs: [
        'Holding a Higher Technician Diploma (BTS) in Information Systems Development from Casablanca, I am currently pursuing a Full Stack Web Development specialization (Java & Angular) at YOUCODE-UM6P on the Youssoufia campus.',
        'Through my internships and hands-on experience with ServiceNow at UX4MATION, I developed a disciplined approach to software delivery: requirements analysis, database modeling, role-based access design, and careful usability across desktop and mobile.',
        'I am also exploring generative AI technologies applied to business software — including Spring AI, LangChain, RAG architectures, and MCP — to build modern, reliable, and practical web applications.',
      ],
      cvButton: 'Download full resume (PDF)',
    },
    skills: {
      index: '02. Skills',
      heading: 'Technical stack, tools, and soft skills',
      categories: [
        {
          title: 'Programming Languages',
          items: ['Java', 'JavaScript', 'PHP', 'C'],
        },
        {
          title: 'Front-end & Back-end',
          items: ['HTML5', 'CSS3', 'Blade'],
        },
        {
          title: 'Frameworks & Libraries',
          items: ['Spring Boot', 'Spring Framework', 'Laravel', 'Tailwind CSS', 'Bootstrap', 'Spring AI', 'LangChain'],
        },
        {
          title: 'Databases',
          items: ['MySQL', 'PostgreSQL', 'SQL Server', 'pgvector'],
        },
        {
          title: 'AI & Generative AI',
          items: [
            'Large Language Models (LLM)',
            'Prompt Engineering',
            'RAG (Retrieval-Augmented Generation)',
            'Agentic RAG',
            'Semantic Search',
            'Embeddings',
            'AI Agents',
            'Tool Calling',
            'Function Calling',
            'ChatClient',
            'MCP (Model Context Protocol)',
            'MCP Server/Client',
            'LLM API Integration',
            'AI-powered Business Applications',
          ],
        },
        {
          title: 'Design & Methodologies',
          items: ['UML', 'Merise', 'Project Management'],
        },
        {
          title: 'Tools & Environments',
          items: ['Git', 'GitHub', 'Postman', 'Maven', 'Figma', 'Canva', 'Trello'],
        },
      ],
      softSkillsHeading: 'Soft Skills',
      softSkills: ['Teamwork', 'Time Management', 'Stress Management', 'Adaptability'],
      languagesHeading: 'Languages',
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'French', level: 'Advanced (B2)' },
        { name: 'English', level: 'Professional (A2)' },
      ],
    },
    projects: {
      index: '03. Selected Projects',
      heading: 'Web applications built at YouCode',
      hint: 'Select any project to inspect its architecture and implementation details.',
      featuredLabel: 'Featured project',
      viewDetails: 'View details',
      items: [
        {
          id: 'ilham-collection',
          title: 'IlhamCollection',
          category: 'Web platform · Catalog & booking',
          subtitle: 'Web application for renting caftans & wedding accessories',
          year: '2026',
          summary:
            'Rental platform featuring a structured catalog, search filters, and a booking workflow crafted for desktop and mobile browsing.',
          context:
            'Built during my YouCode training to offer an online platform dedicated to showcasing and renting traditional caftans and wedding accessories.',
          role: 'Full Stack Developer — architecture design, catalog implementation, filtering logic, and booking workflow.',
          technologies: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
          result:
            'Delivered a web application with a structured catalog, search filters, and a reservation system wrapped in an elegant, mobile-friendly responsive interface.',
          highlights: [
            'Structured catalog of caftans and wedding accessories',
            'Integrated filtering and reservation workflow',
            'Elegant responsive interface tailored for mobile users',
          ],
        },
        {
          id: 'color4you',
          title: 'Color4You',
          category: 'Management app · Library',
          subtitle: 'Web application for library management',
          year: '2026',
          summary:
            'Centralized management of members, catalog entries, reservations, and reading sessions within a clear workspace.',
          context:
            'Developed at YouCode to centralize and streamline day-to-day operations for a library and its patrons.',
          role: 'Full Stack Developer — data modeling, core management features, and user interface development.',
          technologies: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
          result:
            'Web application enabling structured management of users, catalog items, reservations, and scheduled sessions.',
          highlights: [
            'Structured user and catalog management',
            'Reservation tracking and session scheduling',
            'Clear interface designed for daily workflows',
          ],
        },
        {
          id: 'easycoloc',
          title: 'EasyColoc',
          category: 'Collaborative app · Shared housing',
          subtitle: 'Web application for shared housing management',
          year: '2026',
          summary:
            'Member management, invitations, and shared expense tracking backed by authentication and Admin / User roles.',
          context:
            'Created at YouCode to simplify everyday coordination and shared budgeting among roommates.',
          role: 'Full Stack Developer — authentication, role permissions, member management, and shared expense modules.',
          technologies: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS', 'JavaScript'],
          result:
            'Functional platform covering member onboarding, invitations, and shared expenses with authentication and Administrator / User role separation.',
          highlights: [
            'Member management and invitation flow',
            'Shared expense tracking and organization',
            'Authentication with Admin / User roles',
          ],
        },
      ],
      modal: {
        kickerPrefix: 'YouCode Project',
        closeAria: 'Close project details',
        close: 'Close',
        contextLabel: 'Context & objective',
        roleLabel: 'My role',
        highlightsLabel: 'Key features',
        techLabel: 'Technologies used',
        resultLabel: 'Outcome',
        sourceCode: 'Source code',
        liveDemo: 'Live demo',
        discussProject: 'Discuss this project',
        mailSubjectPrefix: 'Regarding project',
      },
    },
    experiences: {
      index: '04. Work Experience & Internships',
      heading: 'Professional timeline',
      items: [
        {
          id: 'ux4mation',
          role: 'ServiceNow Developer',
          company: 'UX4MATION',
          period: '11/2025 – 11/2026',
          missions: [
            'Administration and configuration of the ServiceNow platform.',
            'Application of core ITSM concepts and service workflows.',
            'Hands-on work with the CMDB and the CSDM data model.',
            'Earned the ServiceNow Certified System Administrator (CSA) certification.',
          ],
        },
        {
          id: 'color4you-stage',
          role: 'PFA Internship',
          company: 'Color4you',
          period: '05/2026 – 07/2026',
          location: 'Casablanca',
          missions: [
            'Requirements analysis and functional design tailored to business goals.',
            'Development of management modules for products, categories, reservations, and users.',
            'Implementation of role-based access and dedicated spaces for different user profiles.',
            'Design of a responsive, intuitive interface integrated with the database.',
          ],
        },
        {
          id: 'babess-industries',
          role: 'Graduation Internship (PFE)',
          company: 'Babess Industries',
          period: '06/2024 – 07/2024',
          location: 'Rabat',
          missions: [
            'Designed and built a corporate showcase website presenting company activities and services.',
            'Created a responsive and interactive interface using HTML, CSS, Bootstrap, and JavaScript.',
            'Integrated a contact form enabling visitors to submit inquiries.',
            'Improved overall usability, navigation flow, and content clarity.',
          ],
        },
        {
          id: 'ste-maroc',
          role: 'PFA Internship',
          company: 'STE Maroc Ingénierie et Technologies Industrielles',
          period: '08/2023 – 09/2023',
          location: 'Safi',
          missions: [
            'Analyzed company needs and contributed to the design of its website.',
            'Built informational pages showcasing the company, its activities, and its services.',
            'Implemented a clear multi-device interface using HTML, CSS, Bootstrap, and JavaScript.',
            'Organized and integrated content to strengthen professional presentation.',
          ],
        },
      ],
    },
    education: {
      index: '05. Education',
      heading: 'Academic background',
      certIndex: 'Certifications',
      certHeading: 'Certifications earned',
      items: [
        {
          degree: 'Full Stack Web Developer — Java & Angular Specialization',
          institution: 'YOUCODE-UM6P · Youssoufia Campus',
          period: '2025 – Present',
          location: 'Youssoufia',
        },
        {
          degree: 'Higher Technician in Information Systems Development (BTS)',
          institution: 'Brevet de Technicien Supérieur',
          period: '2022 – 2024',
          location: 'Casablanca',
        },
        {
          degree: 'Baccalaureate in Electrical Sciences and Technologies',
          institution: 'Lycée Ibno Mandour',
          period: '2022',
          location: 'Casablanca',
        },
      ],
      certifications: [
        { title: 'ServiceNow Certified System Administrator (CSA)', issuer: 'ServiceNow', domain: 'ServiceNow' },
        { title: 'Micro-Certification — CMDB Fundamentals', issuer: 'ServiceNow', domain: 'ServiceNow' },
        { title: 'Micro-Certification — CSDM (Common Service Data Model)', issuer: 'ServiceNow', domain: 'ServiceNow' },
        { title: 'Artificial Intelligence Certificate', issuer: 'University of Helsinki', domain: 'Artificial Intelligence' },
        { title: 'PHP & MySQL Certificate', issuer: 'Udemy', domain: 'Web Development & Databases' },
        { title: 'HTML & CSS Certificate', issuer: 'Udemy', domain: 'Web Development & Databases' },
        { title: 'SQL Island Certificate', issuer: 'SQL Island', domain: 'Web Development & Databases' },
        { title: 'Amazon CEO Certificate', issuer: 'Udemy', domain: 'Management' },
      ],
    },
    contact: {
      index: '06. Contact',
      heading: 'Get in touch about an opportunity',
      lead: 'Looking for an intern, apprentice, or junior developer in Full Stack engineering or ServiceNow? Feel free to reach out directly.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      copy: 'Copy',
      copied: 'Copied',
      copyEmailAria: 'Copy email address',
      copyPhoneAria: 'Copy phone number',
      copyLinkedinAria: 'Copy LinkedIn name',
      copyGithubAria: 'Copy GitHub name',
      downloadCv: 'Download CV',
      viewPdf: 'Open PDF',
      form: {
        heading: 'Send a message',
        hint: 'This form prepares a pre-filled email inside your default mail client.',
        nameLabel: 'Full name',
        namePlaceholder: 'Your name',
        emailLabel: 'Your email',
        emailPlaceholder: 'name@company.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Interview invitation, internship, project…',
        messageLabel: 'Message',
        messagePlaceholder: 'Briefly describe the role, team, or reason for reaching out.',
        submit: 'Prepare email',
        recipientLabel: 'Recipient',
        errorRequired: 'Please fill in your name, email address, and message.',
        errorEmail: 'Please enter a valid email address.',
        draftReady:
          'Draft ready for your email app. If it did not open automatically, copy your message below.',
        copyMessage: 'Copy message',
        mailSubjectFallback: 'Portfolio inquiry',
        nameLine: 'Name',
        emailLine: 'Email',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      downloadCv: 'Download CV',
      backToTop: 'Back to top',
    },
  },
};
