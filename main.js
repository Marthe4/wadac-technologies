
"use strict";

/* ==========================================
   WADAC TECHNOLOGIES
   SCRIPT PRINCIPAL
   VERSION 1.0
========================================== */

const translations = {

  fr: {
    topline: "Votre partenaire en technologie et transformation numérique",
    topCta: "Parlons de votre projet",
    navAbout: "À propos",
    navServices: "Services",
    navPricing: "Tarifs",
    navPortfolio: "Portfolio",
    navFaq: "FAQ",
    navContact: "Contact",

    heroEyebrow: "TECHNOLOGIE · CRÉATIVITÉ · PERFORMANCE",
    heroTitle: 'Le numérique qui fait avancer <em>vos ambitions.</em>',
    heroText: "Nous concevons des solutions digitales utiles, performantes et évolutives pour aider les entrepreneurs et les organisations à passer au niveau supérieur.",
    heroCta: "Démarrer un projet",
    heroSecondary: "Découvrir nos services",
    heroProof: "Une approche intégrée, de l'idée à la mise en ligne.",
    heroBottom: "DE L'IDÉE À L'IMPACT",
    trustLabel: "NOS DOMAINES D'EXPERTISE",

    aboutTag: "QUI SOMMES-NOUS ?",
    aboutTitle: 'La technologie doit être un <em>levier de croissance.</em>',
    aboutText: "WADAC Technologies est une marque de services numériques qui aide les entrepreneurs, les PME et les organisations à concevoir, moderniser et exploiter des outils technologiques adaptés à leurs objectifs.",
    aboutText2: "Nous réunissons développement web, applications, digitalisation des opérations, automatisation, intelligence artificielle et services cloud dans une approche cohérente.",
    aboutLink: "Construisons quelque chose d'utile ensemble",

    value1Title: "Innovation utile",
    value1Text: "La technologie au service de vrais besoins.",
    value2Title: "Fiabilité",
    value2Text: "Des solutions pensées pour durer et évoluer.",
    value3Title: "Accessibilité",
    value3Text: "Des offres adaptées à différents budgets.",
    value4Title: "Excellence",
    value4Text: "Le souci du détail à chaque étape.",

    servicesTag: "CE QUE NOUS FAISONS",
    servicesTitle: 'Des solutions pour <em>chaque étape</em> de votre évolution.',
    servicesIntro: "Un seul partenaire pour créer votre présence numérique, optimiser vos opérations et faire évoluer votre infrastructure.",

    pricingTag: "INVESTISSEZ AVEC CLARTÉ",
    pricingTitle: 'Des tarifs transparents.<br><em>Des projets sur mesure.</em>',
    pricingIntro: "Voici nos prix de départ indicatifs. Le devis final dépend du périmètre, des fonctionnalités, des contenus et des intégrations nécessaires.",
    tabWeb: "Sites web",
    tabApps: "Applications",
    tabDigital: "Digitalisation & IA",
    tabCare: "Maintenance",
    pricingNote: "Prix affichés en USD à titre indicatif. Hébergement, nom de domaine, licences, API, frais de paiement et services tiers sont facturés séparément lorsqu'ils s'appliquent. Un devis écrit confirme toujours le prix et le délai.",

    processTag: "NOTRE MÉTHODE",
    processTitle: 'Simple, structurée, <em>orientée résultats.</em>',
    processIntro: "Chaque collaboration suit un cadre clair pour maîtriser les attentes, les délais et le budget.",
    step1Title: "Échange & diagnostic",
    step1Text: "Nous comprenons votre activité, vos objectifs et vos contraintes.",
    step2Title: "Proposition & plan",
    step2Text: "Vous recevez une proposition, un périmètre et un calendrier.",
    step3Title: "Conception & réalisation",
    step3Text: "Nous construisons, testons et partageons les avancées.",
    step4Title: "Livraison & suivi",
    step4Text: "Nous livrons la solution et définissons les besoins de suivi.",

    portfolioTag: "QUELQUES EXEMPLES",
    portfolioTitle: 'Des idées transformées en <em>expériences digitales.</em>',
    portfolioIntro: "Notre portfolio présentera progressivement des projets réalisés, des prototypes et des démonstrations de savoir-faire.",
    portfolioLink: "Discuter de votre projet",
    project1: "Démonstration de site catalogue automobile",
    project2: "Concept d'outil interne de gestion de projets",
    portfolioDisclaimer: "Note : les éléments présentés ici sont des démonstrations et concepts internes, pas des références de clients payants.",

    faqTag: "VOUS AVEZ DES QUESTIONS ?",
    faqTitle: 'Les réponses avant <em>de vous lancer.</em>',
    faqIntro: "Vous ne trouvez pas l'information recherchée ? Écrivez-nous et parlons de votre besoin.",
    faqCta: "Poser une question",

    contactTag: "PASSER À L'ACTION",
    contactTitle: 'Votre prochain projet commence <em>ici.</em>',
    contactText: "Décrivez-nous votre idée. Nous reviendrons vers vous pour mieux comprendre vos besoins et préparer une proposition adaptée.",
    emailLabel: "E-MAIL",
    coverageLabel: "ZONE D'INTERVENTION",
    coverage: "RDC & international",

    formTitle: "Parlons de votre projet",
    formSub: "Les champs marqués d'un * sont obligatoires.",
    nameLabel: "Nom complet *",
    companyLabel: "Entreprise",
    formEmail: "Adresse e-mail *",
    countryLabel: "Pays *",
    serviceLabel: "Service recherché *",
    chooseService: "Choisir un service",
    otherService: "Autre / Conseil",
    budgetLabel: "Budget estimé (USD)",
    budgetFlexible: "À discuter",
    timelineLabel: "Délai souhaité",
    timelineFlexible: "Flexible",
    timelineUrgent: "Dès que possible",
    messageLabel: "Décrivez votre projet *",
    sendBtn: "Envoyer la demande",

    privacyNote: "En envoyant ce formulaire, vous acceptez que WADAC utilise ces informations uniquement pour répondre à votre demande. Le formulaire sera connecté à notre système de gestion lors de la prochaine phase.",

    footerText: "Le numérique qui fait avancer vos ambitions.",
    footerExplore: "Explorer",
    footerHelp: "Besoin d'aide ?",
    rights: "Tous droits réservés.",
    footerPosition: "Your Technology & Digital Transformation Partner",

    placeholderName: "Votre nom",
    placeholderCompany: "Nom de l'entreprise",
    placeholderEmail: "vous@exemple.com",
    placeholderCountry: "Ex. : RDC",
    placeholderMessage: "Parlez-nous de vos objectifs, besoins et fonctionnalités..."
  },

  en: {
    topline: "Your partner in technology and digital transformation",
    topCta: "Let's discuss your project",
    navAbout: "About",
    navServices: "Services",
    navPricing: "Pricing",
    navPortfolio: "Portfolio",
    navFaq: "FAQ",
    navContact: "Contact",

    heroEyebrow: "TECHNOLOGY · CREATIVITY · PERFORMANCE",
    heroTitle: 'Digital solutions that move <em>your ambitions forward.</em>',
    heroText: "We design useful, high-performing and scalable digital solutions that help entrepreneurs and organizations move to the next level.",
    heroCta: "Start a project",
    heroSecondary: "Explore our services",
    heroProof: "An integrated approach, from idea to launch.",
    heroBottom: "FROM IDEA TO IMPACT",
    trustLabel: "OUR AREAS OF EXPERTISE",

    aboutTag: "WHO WE ARE",
    aboutTitle: 'Technology should be a <em>driver of growth.</em>',
    aboutText: "WADAC Technologies is a digital services brand helping entrepreneurs, SMEs and organizations design, modernize and operate technology tools aligned with their goals.",
    aboutText2: "We bring together web development, applications, business digitalization, automation, artificial intelligence and cloud services in one coherent approach.",
    aboutLink: "Let's build something useful together",

    value1Title: "Useful innovation",
    value1Text: "Technology focused on real needs.",
    value2Title: "Reliability",
    value2Text: "Solutions designed to last and evolve.",
    value3Title: "Accessibility",
    value3Text: "Offers adapted to different budgets.",
    value4Title: "Excellence",
    value4Text: "Attention to detail at every stage.",

    servicesTag: "WHAT WE DO",
    servicesTitle: 'Solutions for <em>every stage</em> of your growth.',
    servicesIntro: "One partner to build your digital presence, optimize operations and grow your infrastructure.",

    pricingTag: "INVEST WITH CLARITY",
    pricingTitle: 'Transparent pricing.<br><em>Tailored projects.</em>',
    pricingIntro: "These are indicative starting prices. The final quote depends on scope, features, content and required integrations.",
    tabWeb: "Websites",
    tabApps: "Applications",
    tabDigital: "Digitalization & AI",
    tabCare: "Maintenance",
    pricingNote: "Prices are indicative and shown in USD. Hosting, domain names, licenses, APIs, payment fees and third-party services are billed separately when applicable. A written quote always confirms the price and timeline.",

    processTag: "OUR APPROACH",
    processTitle: 'Clear, structured, <em>results-driven.</em>',
    processIntro: "Every engagement follows a clear framework to manage expectations, timelines and budget.",
    step1Title: "Discovery & assessment",
    step1Text: "We learn about your business, goals and constraints.",
    step2Title: "Proposal & roadmap",
    step2Text: "You receive a proposal, project scope and timeline.",
    step3Title: "Design & development",
    step3Text: "We build, test and share progress updates.",
    step4Title: "Delivery & support",
    step4Text: "We deliver the solution and define ongoing support needs.",

    portfolioTag: "SELECTED EXAMPLES",
    portfolioTitle: 'Ideas transformed into <em>digital experiences.</em>',
    portfolioIntro: "Our portfolio will progressively feature delivered projects, prototypes and demonstrations of our capabilities.",
    portfolioLink: "Discuss your project",
    project1: "Automotive catalogue website demonstration",
    project2: "Internal project management tool concept",
    portfolioDisclaimer: "Note: items shown here are internal demos and concepts, not paid-client references.",

    faqTag: "HAVE QUESTIONS?",
    faqTitle: 'Answers before <em>you get started.</em>',
    faqIntro: "Can't find the information you need? Get in touch and tell us what you're looking for.",
    faqCta: "Ask a question",

    contactTag: "LET'S GET STARTED",
    contactTitle: 'Your next project starts <em>here.</em>',
    contactText: "Tell us about your idea. We'll get back to you to understand your needs and prepare a suitable proposal.",
    emailLabel: "EMAIL",
    coverageLabel: "SERVICE AREA",
    coverage: "DRC & international",

    formTitle: "Let's talk about your project",
    formSub: "Fields marked with * are required.",
    nameLabel: "Full name *",
    companyLabel: "Company",
    formEmail: "Email address *",
    countryLabel: "Country *",
    serviceLabel: "Service required *",
    chooseService: "Choose a service",
    otherService: "Other / Consulting",
    budgetLabel: "Estimated budget (USD)",
    budgetFlexible: "To discuss",
    timelineLabel: "Desired timeline",
    timelineFlexible: "Flexible",
    timelineUrgent: "As soon as possible",
    messageLabel: "Describe your project *",
    sendBtn: "Send inquiry",

    privacyNote: "By submitting this form, you agree that WADAC may use this information only to respond to your inquiry. The form will be connected to our management system in the next phase.",

    footerText: "Digital solutions that move your ambitions forward.",
    footerExplore: "Explore",
    footerHelp: "Need help?",
    rights: "All rights reserved.",
    footerPosition: "Your Technology & Digital Transformation Partner",

    placeholderName: "Your name",
    placeholderCompany: "Company name",
    placeholderEmail: "you@example.com",
    placeholderCountry: "e.g. DRC",
    placeholderMessage: "Tell us about your goals, needs and required features..."
  }

};


/* ==========================================
   1. SERVICES
========================================== */

const serviceData = {

  fr: [
    [
      "⌘",
      "WADAC WEB",
      "Votre présence en ligne, conçue pour inspirer confiance et convertir.",
      "Sites vitrines et institutionnels",
      "Catalogues et boutiques e-commerce",
      "Refonte, performance et référencement de base"
    ],
    [
      "▣",
      "WADAC APPS",
      "Des applications web et mobiles adaptées à vos processus et à vos utilisateurs.",
      "Applications web sur mesure",
      "Portails clients et espaces membres",
      "Outils de gestion et applications mobiles"
    ],
    [
      "▤",
      "WADAC BUSINESS",
      "Digitalisez vos opérations et gagnez en visibilité sur votre activité.",
      "Gestion des ventes et stocks",
      "Facturation et suivi commercial",
      "Tableaux de bord et workflows métier"
    ],
    [
      "✳",
      "WADAC AI & AUTOMATION",
      "Réduisez les tâches répétitives et exploitez le potentiel de l'intelligence artificielle.",
      "Chatbots et assistants IA",
      "Automatisation de tâches et processus",
      "Intégration d'API et outils intelligents"
    ],
    [
      "☁",
      "WADAC CLOUD",
      "Des fondations numériques accessibles, évolutives et adaptées à vos besoins.",
      "Hébergement et déploiement",
      "Configuration cloud et sauvegardes",
      "Domaines, e-mails professionnels et migration"
    ],
    [
      "⚙",
      "WADAC CARE",
      "Gardez vos outils numériques sécurisés, disponibles et à jour.",
      "Maintenance et mises à jour",
      "Support technique et corrections",
      "Surveillance, sauvegardes et optimisation"
    ]
  ],

  en: [
    [
      "⌘",
      "WADAC WEB",
      "An online presence designed to build trust and convert visitors.",
      "Showcase and corporate websites",
      "Catalogues and e-commerce stores",
      "Redesign, performance and basic SEO"
    ],
    [
      "▣",
      "WADAC APPS",
      "Web and mobile applications tailored to your processes and users.",
      "Custom web applications",
      "Customer portals and member areas",
      "Management tools and mobile apps"
    ],
    [
      "▤",
      "WADAC BUSINESS",
      "Digitalize your operations and gain visibility into your business.",
      "Sales and inventory management",
      "Invoicing and sales tracking",
      "Dashboards and business workflows"
    ],
    [
      "✳",
      "WADAC AI & AUTOMATION",
      "Reduce repetitive tasks and unlock the potential of artificial intelligence.",
      "AI chatbots and assistants",
      "Task and process automation",
      "API integrations and smart tools"
    ],
    [
      "☁",
      "WADAC CLOUD",
      "Accessible and scalable digital foundations tailored to your needs.",
      "Hosting and deployment",
      "Cloud setup and backups",
      "Domains, business email and migration"
    ],
    [
      "⚙",
      "WADAC CARE",
      "Keep your digital tools secure, available and up to date.",
      "Maintenance and updates",
      "Technical support and fixes",
      "Monitoring, backups and optimization"
    ]
  ]

};


/* ==========================================
   2. TARIFS
   Prix de départ indicatifs en USD
========================================== */

const priceData = {

  fr: {

    web: [
      [
        "Landing page",
        "$180",
        "Page unique orientée conversion.",
        "Design responsive",
        "Formulaire de contact",
        "Intégration réseaux sociaux"
      ],
      [
        "Site professionnel",
        "$550",
        "Site multi-pages pour présenter votre activité.",
        "Jusqu'à 5 pages de base",
        "Design personnalisé",
        "Formulaire et optimisation de base"
      ],
      [
        "E-commerce",
        "$950",
        "Boutique en ligne avec catalogue et parcours de commande.",
        "Catalogue produits",
        "Panier et commande",
        "Configuration paiement selon prestataire"
      ]
    ],

    apps: [
      [
        "Application web simple",
        "$900",
        "Application avec fonctionnalités ciblées.",
        "Interface responsive",
        "Authentification si nécessaire",
        "Fonctionnalités définies au devis"
      ],
      [
        "Application de gestion",
        "$1,600",
        "Outil métier pour structurer vos opérations.",
        "Modules de gestion",
        "Tableaux de bord",
        "Gestion des rôles selon périmètre"
      ],
      [
        "Portail client / plateforme",
        "$2,200+",
        "Espace dédié à vos clients ou utilisateurs.",
        "Comptes et espaces privés",
        "Fonctionnalités sur mesure",
        "Intégrations selon besoins"
      ]
    ],

    digital: [
      [
        "Diagnostic numérique",
        "$60",
        "Analyse initiale de vos outils et processus.",
        "Échange de cadrage",
        "Analyse des besoins",
        "Recommandations prioritaires"
      ],
      [
        "Automatisation ciblée",
        "$250+",
        "Automatisation d'un processus défini.",
        "Étude du workflow",
        "Configuration et tests",
        "Documentation de base"
      ],
      [
        "Assistant IA / chatbot",
        "$450+",
        "Assistant connecté à une base de connaissances ou un canal.",
        "Cadrage des usages",
        "Configuration initiale",
        "Tests et ajustements"
      ]
    ],

    care: [
      [
        "Essentiel — site",
        "$35/mois",
        "Pour un site vitrine avec besoins limités.",
        "Mises à jour périodiques",
        "Sauvegarde planifiée",
        "Contrôle de disponibilité"
      ],
      [
        "Business — site",
        "$75/mois",
        "Pour un site actif nécessitant un suivi régulier.",
        "Suivi technique régulier",
        "Corrections mineures",
        "Rapport périodique"
      ],
      [
        "Premium — site",
        "$150/mois",
        "Pour un site exigeant un accompagnement renforcé.",
        "Priorité de traitement",
        "Optimisation continue",
        "Support renforcé"
      ]
    ]

  },

  en: {

    web: [
      [
        "Landing page",
        "$180",
        "A single-page website focused on conversion.",
        "Responsive design",
        "Contact form",
        "Social media integration"
      ],
      [
        "Professional website",
        "$550",
        "A multi-page website to present your business.",
        "Up to 5 core pages",
        "Custom design",
        "Form and basic optimization"
      ],
      [
        "E-commerce",
        "$950",
        "An online store with catalogue and ordering journey.",
        "Product catalogue",
        "Cart and ordering",
        "Payment setup subject to provider"
      ]
    ],

    apps: [
      [
        "Simple web application",
        "$900",
        "An application with focused features.",
        "Responsive interface",
        "Authentication if required",
        "Features defined in the quote"
      ],
      [
        "Management application",
        "$1,600",
        "A business tool to structure your operations.",
        "Management modules",
        "Dashboards",
        "Role management as scoped"
      ],
      [
        "Customer portal / platform",
        "$2,200+",
        "A dedicated space for customers or users.",
        "Accounts and private areas",
        "Custom features",
        "Integrations as needed"
      ]
    ],

    digital: [
      [
        "Digital assessment",
        "$60",
        "Initial review of your tools and processes.",
        "Discovery session",
        "Needs analysis",
        "Priority recommendations"
      ],
      [
        "Targeted automation",
        "$250+",
        "Automation of a defined process.",
        "Workflow assessment",
        "Setup and testing",
        "Basic documentation"
      ],
      [
        "AI assistant / chatbot",
        "$450+",
        "An assistant connected to a knowledge base or channel.",
        "Use-case definition",
        "Initial configuration",
        "Testing and adjustments"
      ]
    ],

    care: [
      [
        "Essential — website",
        "$35/mo",
        "For a showcase website with limited needs.",
        "Periodic updates",
        "Scheduled backup",
        "Availability checks"
      ],
      [
        "Business — website",
        "$75/mo",
        "For an active website requiring regular follow-up.",
        "Regular technical checks",
        "Minor fixes",
        "Periodic report"
      ],
      [
        "Premium — website",
        "$150/mo",
        "For a website requiring stronger support.",
        "Priority handling",
        "Ongoing optimization",
        "Enhanced support"
      ]
    ]

  }

};


/* ==========================================
   3. FAQ
========================================== */

const faqData = {

  fr: [
    [
      "Quels types de clients accompagnez-vous ?",
      "Nous travaillons avec des entrepreneurs, indépendants, petites et moyennes entreprises, grandes organisations et institutions. Nous étudions également les demandes de particuliers selon la nature du projet."
    ],
    [
      "Travaillez-vous uniquement en RDC ?",
      "Non. WADAC vise le marché de la RDC et les clients internationaux. Les échanges et livrables peuvent être organisés à distance selon le projet."
    ],
    [
      "Comment obtenir un devis ?",
      "Remplissez le formulaire en décrivant votre besoin, vos objectifs, votre budget indicatif et votre délai. Nous pourrons ensuite organiser un échange et vous transmettre une proposition écrite."
    ],
    [
      "Les prix affichés sont-ils définitifs ?",
      "Ce sont des prix de départ indicatifs. Le coût final dépend notamment du nombre de pages ou de modules, des fonctionnalités, des intégrations, du contenu et des contraintes techniques."
    ],
    [
      "Quels sont vos modes de paiement ?",
      "Les modalités sont précisées dans chaque devis ou contrat. Selon le type de projet, un acompte est généralement demandé avant le démarrage, puis les paiements suivent les étapes convenues."
    ],
    [
      "Le nom de domaine et l'hébergement sont-ils inclus ?",
      "Pas automatiquement. Les domaines, hébergements, licences, API et autres services tiers sont indiqués séparément dans la proposition lorsqu'ils sont nécessaires."
    ],
    [
      "Pouvez-vous moderniser un site existant ?",
      "Oui. Nous pouvons réaliser un diagnostic, corriger des problèmes, améliorer le design, les performances, l'expérience mobile ou reconstruire certaines parties selon l'état du site."
    ],
    [
      "Proposez-vous un service après livraison ?",
      "Oui. WADAC CARE propose des formules de maintenance et de support. Le périmètre, les délais de réponse et les interventions incluses sont définis dans l'offre retenue."
    ],
    [
      "Qui possède le site ou l'application après livraison ?",
      "Les droits, fichiers remis, accès et éventuelles licences sont précisés dans l'accord de prestation. Les composants tiers restent soumis à leurs licences respectives."
    ],
    [
      "Pouvez-vous travailler avec un budget limité ?",
      "Nous pouvons prioriser les fonctionnalités essentielles et organiser le projet en phases. Cela permet de lancer une première version utile, puis de l'enrichir progressivement."
    ],
    [
      "Combien de temps prend un projet ?",
      "Le délai dépend du périmètre, de la disponibilité des contenus et des validations. Une estimation réaliste est indiquée dans le devis après cadrage."
    ],
    [
      "Le formulaire envoie-t-il déjà les demandes ?",
      "Dans cette première version, le formulaire prépare une demande via WhatsApp ou e-mail après configuration des coordonnées. La sauvegarde automatique dans notre système sera ajoutée lors de l'intégration Supabase."
    ]
  ],

  en: [
    [
      "What types of clients do you work with?",
      "We work with entrepreneurs, freelancers, small and medium-sized businesses, large organizations and institutions. We also review individual requests depending on the project."
    ],
    [
      "Do you only work in the DRC?",
      "No. WADAC targets clients in the DRC and internationally. Communication and delivery can be handled remotely depending on the project."
    ],
    [
      "How can I request a quote?",
      "Complete the form with your needs, goals, indicative budget and timeline. We can then arrange a discussion and send you a written proposal."
    ],
    [
      "Are the displayed prices final?",
      "They are indicative starting prices. The final cost depends on pages or modules, features, integrations, content and technical requirements."
    ],
    [
      "What payment methods do you accept?",
      "Payment terms are specified in each quote or agreement. Depending on the project, a deposit is generally required before work begins, with later payments tied to agreed milestones."
    ],
    [
      "Are domain names and hosting included?",
      "Not automatically. Domains, hosting, licenses, APIs and other third-party services are listed separately in the proposal when required."
    ],
    [
      "Can you modernize an existing website?",
      "Yes. We can assess, fix issues, improve design, performance and mobile experience, or rebuild selected parts depending on the site's condition."
    ],
    [
      "Do you provide support after delivery?",
      "Yes. WADAC CARE offers maintenance and support plans. Scope, response times and included interventions are defined in the selected offer."
    ],
    [
      "Who owns the website or application after delivery?",
      "Rights, delivered files, access and any licenses are specified in the service agreement. Third-party components remain subject to their respective licenses."
    ],
    [
      "Can you work with a limited budget?",
      "We can prioritize essential features and split the project into phases. This allows you to launch a useful first version and improve it over time."
    ],
    [
      "How long does a project take?",
      "Timing depends on scope, content availability and approvals. A realistic estimate is provided in the quote after discovery."
    ],
    [
      "Does the form already save inquiries?",
      "In this first version, the form prepares an inquiry through WhatsApp or email once your contact details are configured. Automatic storage in our system will be added during the Supabase integration."
    ]
  ]

};


/* ==========================================
   4. VARIABLES
========================================== */

let currentLang = "fr";
let currentTab = "web";

const $ = (selector) => document.querySelector(selector);


/* ==========================================
   5. AFFICHAGE DES SERVICES
========================================== */

function renderServices() {

  const items = serviceData[currentLang];

  $("#servicesGrid").innerHTML = items.map(item => `

    <article class="service-card">

      <div class="service-icon">${item[0]}</div>

      <h3>${item[1]}</h3>

      <p>${item[2]}</p>

      <ul>
        ${item.slice(3).map(detail => `
          <li>${detail}</li>
        `).join("")}
      </ul>

    </article>

  `).join("");

}


/* ==========================================
   6. AFFICHAGE DES TARIFS
========================================== */

function renderPrices() {

  const items = priceData[currentLang][currentTab];

  const popularText =
    currentLang === "fr" ? "OFFRE POPULAIRE" : "POPULAR OPTION";

  const quoteText =
    currentLang === "fr" ? "Demander un devis" : "Request a quote";

  $("#priceGrid").innerHTML = items.map((item, index) => `

    <article class="price-card ${index === 1 ? "featured" : ""}">

      ${index === 1 ? `
        <span class="popular">${popularText}</span>
      ` : ""}

      <h3>${item[0]}</h3>

      <div class="price">${item[1]}</div>

      <p>${item[2]}</p>

      <ul>
        ${item.slice(3).map(detail => `
          <li>${detail}</li>
        `).join("")}
      </ul>

      <a href="#contact">${quoteText} ↗</a>

    </article>

  `).join("");

}


/* ==========================================
   7. AFFICHAGE FAQ
========================================== */

function renderFaq() {

  const items = faqData[currentLang];

  $("#faqList").innerHTML = items.map((item, index) => `

    <article class="faq-item ${index === 0 ? "open" : ""}">

      <button
        class="faq-question"
        type="button"
        aria-expanded="${index === 0}"
      >
        <span>${item[0]}</span>
        <span>+</span>
      </button>

      <div class="faq-answer">
        ${item[1]}
      </div>

    </article>

  `).join("");

  document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {

      const item = button.closest(".faq-item");

      item.classList.toggle("open");

      button.setAttribute(
        "aria-expanded",
        item.classList.contains("open")
      );

    });

  });

}


/* ==========================================
   8. CHANGEMENT DE LANGUE
========================================== */

function setLanguage(lang) {

  currentLang = lang;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (translations[lang][key]) {
      element.innerHTML = translations[lang][key];
    }

  });

  $("#langSwitch").textContent =
    lang === "fr" ? "EN" : "FR";

  const form = $("#contactForm");

  form.elements.namedItem("name").placeholder =
    translations[lang].placeholderName;

form.elements.namedItem("company").placeholder =
    translations[lang].placeholderCompany;

form.elements.namedItem("email").placeholder =
    translations[lang].placeholderEmail;

form.elements.namedItem("country").placeholder =
    translations[lang].placeholderCountry;

form.elements.namedItem("message").placeholder =
    translations[lang].placeholderMessage;

  renderServices();
  renderPrices();
  renderFaq();

}


/* ==========================================
   9. CONFIGURATION CONTACT
========================================== */

function setupContact() {

  const config = window.WADAC_CONFIG || {};

  const email = config.email || "";

  const whatsapp = (config.whatsapp || "")
    .replace(/\D/g, "");

  const emailLink = $("#emailLink");
  const whatsappLink = $("#whatsappLink");

  if (email && !email.includes("example.com")) {

    emailLink.textContent = email;
    emailLink.href = `mailto:${email}`;

  } else {

    emailLink.textContent =
      currentLang === "fr" ? "À configurer" : "Not configured";

    emailLink.href = "#contact";

  }

  if (whatsapp && whatsapp !== "243000000000") {

    whatsappLink.textContent =
      currentLang === "fr"
        ? "Écrire sur WhatsApp"
        : "Message on WhatsApp";

    whatsappLink.href = `https://wa.me/${whatsapp}`;

    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";

  } else {

    whatsappLink.textContent =
      currentLang === "fr" ? "À configurer" : "Not configured";

    whatsappLink.href = "#contact";

  }

}


/* ==========================================
   10. BOUTON DE LANGUE
========================================== */

$("#langSwitch").addEventListener("click", () => {

  const newLanguage =
    currentLang === "fr" ? "en" : "fr";

  setLanguage(newLanguage);
  setupContact();

});


/* ==========================================
   11. ONGLETS TARIFS
========================================== */

document.querySelectorAll(".pricing-tab").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".pricing-tab").forEach(tab => {
      tab.classList.remove("active");
    });

    button.classList.add("active");

    currentTab = button.dataset.tab;

    renderPrices();

  });

});


/* ==========================================
   12. MENU MOBILE
========================================== */

$("#menuToggle").addEventListener("click", () => {

  const nav = $("#mainNav");

  nav.classList.toggle("open");

  $("#menuToggle").setAttribute(
    "aria-expanded",
    nav.classList.contains("open")
  );

});

document.querySelectorAll("#mainNav a").forEach(link => {

  link.addEventListener("click", () => {

    $("#mainNav").classList.remove("open");

    $("#menuToggle").setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


/* ==========================================
   13. FORMULAIRE DE CONTACT
========================================== */

$("#contactForm").addEventListener("submit", event => {

  event.preventDefault();

  const form = event.currentTarget;

  if (!form.reportValidity()) {
    return;
  }

  const data = new FormData(form);

  const config = window.WADAC_CONFIG || {};

  const email = config.email || "";

  const whatsapp = (config.whatsapp || "")
    .replace(/\D/g, "");

  const subject = encodeURIComponent(
    `WADAC — ${data.get("service")} — ${data.get("name")}`
  );

  const message = `

WADAC TECHNOLOGIES — NOUVELLE DEMANDE

Nom : ${data.get("name")}

Entreprise : ${data.get("company") || "-"}

Email : ${data.get("email")}

Pays : ${data.get("country")}

Service : ${data.get("service")}

Budget : ${data.get("budget")}

Délai : ${data.get("timeline")}


DESCRIPTION DU PROJET :

${data.get("message")}

  `.trim();

  const feedback = $("#formFeedback");

  if (whatsapp && whatsapp !== "243000000000") {

    const whatsappMessage =
      encodeURIComponent(message);

    window.open(
      `https://wa.me/${whatsapp}?text=${whatsappMessage}`,
      "_blank",
      "noopener,noreferrer"
    );

    feedback.textContent =
      currentLang === "fr"
        ? "Votre demande est préparée dans WhatsApp. Vérifiez puis envoyez le message."
        : "Your inquiry is ready in WhatsApp. Review and send the message.";

  }

  else if (email && !email.includes("example.com")) {

    const body = encodeURIComponent(message);

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;

    feedback.textContent =
      currentLang === "fr"
        ? "Votre application e-mail va s'ouvrir pour envoyer la demande."
        : "Your email app will open to send the inquiry.";

  }

  else {

    feedback.textContent =
      currentLang === "fr"
        ? "Configurez d'abord votre e-mail ou votre numéro WhatsApp dans js/config.js."
        : "First configure your email or WhatsApp number in js/config.js.";

  }

});


/* ==========================================
   14. RETOUR EN HAUT
========================================== */

$("#year").textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {

  $("#backTop").classList.toggle(
    "show",
    window.scrollY > 500
  );

});

$("#backTop").addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* ==========================================
   15. INITIALISATION
========================================== */

setLanguage("fr");

setupContact();

console.log("WADAC Technologies : site initialisé.");

