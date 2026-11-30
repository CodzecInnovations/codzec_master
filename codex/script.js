const nav = document.querySelector(".nav");
const menu = document.querySelector(".menu");
const langToggle = document.querySelector(".lang-toggle");

if (menu && nav) {
  menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    const expanded = nav.classList.contains("open");
    menu.setAttribute("aria-expanded", expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

const revealables = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.24 }
  );
  revealables.forEach((el) => observer.observe(el));
} else {
  revealables.forEach((el) => el.classList.add("in-view"));
}

const translations = {
  en: {
    logo: "codzec Innovations",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.about": "Mission",
    "nav.strategy": "Strategy",
    "nav.contact": "Contact",
    "hero.tagline": "Mission-led IT & AI studio",
    "hero.title": "codzec Innovations builds scalable, secure systems and AI agents that move business forward.",
    "hero.body": "We deliver cutting-edge, resilient solutions that streamline operations, enhance customer experiences, and drive sustainable growth.",
    "hero.ctaPrimary": "Book a discovery call",
    "hero.ctaSecondary": "View portfolio",
    "stats.projects": "Projects delivered",
    "stats.uptime": "Uptime managed",
    "stats.countries": "Industries served",
    "hero.card.badge": "Mission",
    "hero.card.title": "Deliver scalable, secure solutions that compound value.",
    "hero.card.body": "We combine architecture, engineering, AI, and security to launch products without compromising reliability.",
    "hero.card.li1": "Customer-centric, quality-driven delivery",
    "hero.card.li2": "Transparent, integrity-first collaboration",
    "hero.card.li3": "Agile, adaptive execution with measurable milestones",
    "hero.card.inline": "Ask about our 6-week accelerator",
    "hero.card.link": "Schedule",
    "services.tagline": "What we do",
    "services.title": "Full-stack services and AI capabilities, built for outcomes.",
    "services.body": "Architecture, delivery, and support blended with security and automation so you launch fast and stay resilient.",
    "svc.software.title": "Product builds",
    "svc.software.body": "Design and ship web/mobile apps and backend APIs that scale cleanly.",
    "svc.software.li1": "Web & mobile applications",
    "svc.software.li2": "Backend APIs and microservices",
    "svc.software.li3": "E-commerce & custom CMS",
    "svc.devops.title": "Reliable delivery",
    "svc.devops.body": "Cloud migration, IaC, and CI/CD to keep shipping fast and safe.",
    "svc.devops.li1": "AWS/GCP/Azure blueprints",
    "svc.devops.li2": "Zero-downtime migrations",
    "svc.devops.li3": "CI/CD pipelines and observability",
    "svc.consult.title": "Guidance & support",
    "svc.consult.body": "Technical audits, stack recommendations, and on-call coverage.",
    "svc.consult.li1": "Architecture and security audits",
    "svc.consult.li2": "Stack and tool selection",
    "svc.consult.li3": "Runbooks and 24/7 support",
    "svc.pentest.title": "Security-first",
    "svc.pentest.body": "Offensive testing and hardening for cloud, apps, and APIs.",
    "svc.pentest.li1": "Security audits and threat modeling",
    "svc.pentest.li2": "Compliance readiness (SOC2, ISO)",
    "svc.pentest.li3": "Remediation playbooks",
    "svc.design.title": "Design that converts",
    "svc.design.body": "From wireframes to responsive systems with accessibility in mind.",
    "svc.design.li1": "Wireframing and prototyping",
    "svc.design.li2": "Responsive product design",
    "svc.design.li3": "Design systems and handoff",
    "svc.data.title": "Decision intelligence",
    "svc.data.body": "Dashboards, ML, and predictive analytics wired into your ops.",
    "svc.data.li1": "Dashboard and BI delivery",
    "svc.data.li2": "ML and predictive analytics",
    "svc.data.li4": "Power BI dashboards and reports",
    "svc.data.li3": "Data pipelines and governance",
    "pill.powerbi": "Power BI",
    "svc.powerbi.title": "Power BI & analytics ops",
    "svc.powerbi.body": "Enterprise-grade reporting, data models, and governance with Power BI.",
    "svc.powerbi.li1": "End-to-end dashboard and report delivery",
    "svc.powerbi.li2": "Semantic models, DAX optimization, and performance tuning",
    "svc.powerbi.li3": "Row-level security, governance, and workspace management",
    "svc.marketing.title": "Marketing that moves the needle",
    "svc.marketing.body": "Strategy, campaigns, and performance ops to fuel launches and scale.",
    "svc.marketing.li1": "Go-to-market strategy and messaging",
    "svc.marketing.li2": "Paid, SEO, and lifecycle campaigns",
    "svc.marketing.li3": "Analytics, landing pages, CRO",
    "svc.api.title": "Connected systems",
    "svc.api.body": "REST/GraphQL APIs and integrations across payments, ERP, and data.",
    "svc.api.li1": "REST/GraphQL design",
    "svc.api.li2": "3rd-party and ERP integrations",
    "svc.api.li3": "Partner platform enablement",
    "svc.staff.title": "Elastic teams",
    "svc.staff.body": "Engineers, designers, and QA embedded with your squad.",
    "svc.staff.li1": "Developers, designers, QA",
    "svc.staff.li2": "Dedicated pods or fractional leads",
    "svc.staff.li3": "On-demand ramp up/down",
    "svc.ai.title": "Automation that learns",
    "svc.ai.body": "AI agents and copilots to accelerate workflows and support.",
    "svc.ai.li1": "Process automation with LLMs",
    "svc.ai.li2": "Retrieval-augmented agents",
    "svc.ai.li3": "Human-in-the-loop guardrails",
    "pill.marketing": "Marketing & Growth",
    "pill.software": "Software Development",
    "pill.devops": "Cloud & DevOps",
    "pill.consult": "IT Consulting",
    "pill.pentest": "Penetration Testing",
    "pill.design": "UI/UX Design",
    "pill.data": "Data & Analytics",
    "pill.api": "API & Integrations",
    "pill.staff": "Staff Augmentation",
    "pill.ai": "AI Agents",
    "work.tagline": "Selected work",
    "work.title": "Recent projects that moved the needle.",
    "work.one.title": "Gavinpreet Constructions Ltd",
    "work.one.body": "Responsive portfolio and lead-gen site showcasing commercial builds, services, and safety credentials.",
    "work.one.m1": "Project gallery with RFQ handoff",
    "work.one.m2": "Performance-tuned, secure hosting",
    "work.one.sector": "Construction",
    "work.one.tag": "Website rebuild",
    "work.two.title": "Shubh Car Detailing & Customization Ltd",
    "work.two.body": "Services and booking site with clear packages, before/after gallery, and routed inquiries.",
    "work.two.m1": "Online booking with service menus",
    "work.two.m2": "CRM-ready lead routing",
    "work.two.sector": "Automotive",
    "work.two.tag": "Booking site",
    "work.three.title": "North America Construction Ltd",
    "work.three.body": "Services site highlighting commercial capabilities, compliance, and project highlights.",
    "work.three.m1": "Bid pack downloads and contact routing",
    "work.three.m2": "Map-based service regions",
    "work.three.sector": "Infrastructure",
    "work.three.tag": "Field ops",
    "work.four.title": "The Browntales",
    "work.four.body": "Event organizer site with packages, past events, and streamlined inquiries.",
    "work.four.m1": "Story-led landing pages",
    "work.four.m2": "Calendar-friendly lead capture",
    "work.four.sector": "Events",
    "work.four.tag": "Brand & site",
    "about.tagline": "Mission & values",
    "about.title": "Practical technologists with enterprise rigor.",
    "about.body": "Mission: deliver cutting-edge, scalable, and secure IT solutions that streamline operations, enhance customer experience, and fuel sustainable growth.",
    "about.values.title": "Core values",
    "about.values.li1": "Customer-centricity and clear communication.",
    "about.values.li2": "Innovation with integrity and transparency.",
    "about.values.li3": "Quality-driven development with security by default.",
    "about.values.li4": "Agile and adaptive delivery with measurable milestones.",
    "about.stats.one": "In industry",
    "about.stats.two.label": "Pods",
    "about.stats.two": "PM + Eng + Design for each engagement",
    "about.stats.three": "Support and on-call rotations",
    "about.stats.four.label": "Certified",
    "about.stats.four": "AWS, GCP, Azure, Kubernetes, Terraform",
    "engagement.tagline": "Engagement model",
    "engagement.title": "Structured to ship value fast.",
    "engagement.one.title": "Discovery & blueprint",
    "engagement.one.body": "We map objectives, architecture options, and risk upfront so delivery is predictable.",
    "engagement.two.title": "Build & iterate",
    "engagement.two.body": "Engineering sprints with weekly demos, performance gates, and security checks.",
    "engagement.three.title": "Launch & support",
    "engagement.three.body": "Handover, training, and on-call coverage so your team stays confident post-launch.",
    "strategy.tagline": "Brand & go-to-market",
    "strategy.title": "Everything you need to show up credibly on day one.",
    "strategy.body": "We package brand, portfolio, and growth motions so your launch is memorable and measurable.",
    "strategy.assets.title": "Checklist",
    "strategy.assets.li1": "Logo and brand palette",
    "strategy.assets.li2": "Website and case-study portfolio",
    "strategy.assets.li3": "Slide deck for sales and pitches",
    "strategy.assets.li4": "Social media presence",
    "strategy.gtm.title": "Launch plan",
    "strategy.gtm.li1": "Launch website and SEO-ready content",
    "strategy.gtm.li2": "Freelance platforms and cold outreach",
    "strategy.gtm.li3": "Tech events, partnerships, and blogging",
    "strategy.gtm.li4": "Continuous optimization with analytics",
    "cta.tagline": "Let’s talk",
    "cta.title": "Ready for a calmer IT roadmap?",
    "cta.body": "Tell us what you’re building. We’ll propose a practical plan within 48 hours.",
    "form.name": "Name",
    "form.email": "Work email",
    "form.summary": "Project summary",
    "form.submit": "Send message",
    "form.disclaimer": "By submitting you agree to be contacted about your project. No spam.",
    "form.name.placeholder": "Alex Morgan",
    "form.email.placeholder": "you@company.com",
    "form.summary.placeholder": "Cloud migration, new product, or support needs",
    "form.success": "Thanks! We received your message.",
    "form.error": "There was an issue. Please try again.",
    "form.sending": "Sending...",
    "footer.body": "Independent IT and AI studio delivering infrastructure, products, and support with enterprise discipline.",
    "footer.copy": "© 2026 codzec Innovations",
    "footer.legal": "Privacy • Terms",
    "pill.assets": "Branding assets",
    "pill.gtm": "Go-to-market",
  },
  fr: {
    logo: "codzec Innovations",
    "nav.services": "Services",
    "nav.work": "Références",
    "nav.about": "Mission",
    "nav.strategy": "Stratégie",
    "nav.contact": "Contact",
    "hero.tagline": "Studio IT & IA guidé par la mission",
    "hero.title": "codzec Innovations crée des systèmes évolutifs et sécurisés et des agents IA qui accélèrent votre business.",
    "hero.body": "Nous livrons des solutions modernes et résilientes qui simplifient les opérations, améliorent l’expérience client et soutiennent une croissance durable.",
    "hero.ctaPrimary": "Planifier un appel découverte",
    "hero.ctaSecondary": "Voir le portfolio",
    "stats.projects": "Projets livrés",
    "stats.uptime": "Disponibilité gérée",
    "stats.countries": "Secteurs servis",
    "hero.card.badge": "Mission",
    "hero.card.title": "Fournir des solutions évolutives et sécurisées qui créent de la valeur durable.",
    "hero.card.body": "Nous combinons architecture, ingénierie, IA et sécurité pour lancer des produits sans compromettre la fiabilité.",
    "hero.card.li1": "Livraison centrée client et orientée qualité",
    "hero.card.li2": "Collaboration transparente et intègre",
    "hero.card.li3": "Exécution agile, avec jalons mesurables",
    "hero.card.inline": "Parlez-nous de notre accélérateur en 6 semaines",
    "hero.card.link": "Planifier",
    "services.tagline": "Ce que nous faisons",
    "services.title": "Des services complets et des capacités IA, orientés résultats.",
    "services.body": "Architecture, delivery et support avec sécurité et automatisation pour lancer vite et rester résilient.",
    "svc.software.title": "Produits sur mesure",
    "svc.software.body": "Concevoir et livrer des apps web/mobile et des APIs backend qui passent à l’échelle.",
    "svc.software.li1": "Applications web et mobiles",
    "svc.software.li2": "APIs backend et microservices",
    "svc.software.li3": "E-commerce et CMS sur mesure",
    "svc.devops.title": "Livraison fiable",
    "svc.devops.body": "Migration cloud, IaC et CI/CD pour livrer vite et en sécurité.",
    "svc.devops.li1": "Blueprints AWS/GCP/Azure",
    "svc.devops.li2": "Migrations sans interruption",
    "svc.devops.li3": "Pipelines CI/CD et observabilité",
    "svc.consult.title": "Conseil & support",
    "svc.consult.body": "Audits techniques, recommandations stack et astreinte.",
    "svc.consult.li1": "Audits d’architecture et de sécurité",
    "svc.consult.li2": "Sélection des outils et stacks",
    "svc.consult.li3": "Runbooks et support 24/7",
    "svc.pentest.title": "Sécurité d’abord",
    "svc.pentest.body": "Tests offensifs et durcissement pour le cloud, les apps et les APIs.",
    "svc.pentest.li1": "Audits de sécurité et threat modeling",
    "svc.pentest.li2": "Préparation conformité (SOC2, ISO)",
    "svc.pentest.li3": "Plans de remédiation",
    "svc.design.title": "Design qui convertit",
    "svc.design.body": "Du wireframe aux systèmes responsives, avec accessibilité intégrée.",
    "svc.design.li1": "Wireframes et prototypes",
    "svc.design.li2": "Design produit responsive",
    "svc.design.li3": "Design systems et handoff",
    "svc.data.title": "Décision augmentée",
    "svc.data.body": "Dashboards, ML et analytics prédictive intégrés à vos opérations.",
    "svc.data.li1": "Dashboards et BI",
    "svc.data.li2": "ML et analytics prédictive",
    "svc.data.li4": "Tableaux de bord et rapports Power BI",
    "svc.data.li3": "Pipelines de données et gouvernance",
    "pill.powerbi": "Power BI",
    "svc.powerbi.title": "Power BI & analytics ops",
    "svc.powerbi.body": "Reporting, modèles de données et gouvernance Power BI prêts pour l’entreprise.",
    "svc.powerbi.li1": "Livraison bout-en-bout de dashboards et rapports",
    "svc.powerbi.li2": "Modèles sémantiques, DAX et optimisation des performances",
    "svc.powerbi.li3": "Sécurité au niveau des lignes, gouvernance et gestion des workspaces",
    "svc.marketing.title": "Marketing qui performe",
    "svc.marketing.body": "Stratégie, campagnes et ops performance pour vos lancements et la scale.",
    "svc.marketing.li1": "Stratégie go-to-market et messaging",
    "svc.marketing.li2": "Paid, SEO et campagnes lifecycle",
    "svc.marketing.li3": "Analytics, landing pages, CRO",
    "svc.api.title": "Systèmes connectés",
    "svc.api.body": "APIs REST/GraphQL et intégrations paiements, ERP, data.",
    "svc.api.li1": "Conception REST/GraphQL",
    "svc.api.li2": "Intégrations tierces et ERP",
    "svc.api.li3": "Activation des partenaires",
    "svc.staff.title": "Équipes élastiques",
    "svc.staff.body": "Ingénieurs, designers et QA intégrés à vos squads.",
    "svc.staff.li1": "Développeurs, designers, QA",
    "svc.staff.li2": "Pods dédiés ou leads fractionnés",
    "svc.staff.li3": "Montée/descente en charge à la demande",
    "svc.ai.title": "Automatisation apprenante",
    "svc.ai.body": "Agents IA et copilotes pour accélérer vos workflows et le support.",
    "svc.ai.li1": "Automatisation de processus avec LLM",
    "svc.ai.li2": "Agents avec RAG",
    "svc.ai.li3": "Garde-fous avec humain dans la boucle",
    "pill.marketing": "Marketing & Growth",
    "pill.software": "Développement logiciel",
    "pill.devops": "Cloud & DevOps",
    "pill.consult": "Conseil IT",
    "pill.pentest": "Tests d’intrusion",
    "pill.design": "UI/UX Design",
    "pill.data": "Data & Analytics",
    "pill.api": "APIs & Intégrations",
    "pill.staff": "Renfort d’équipes",
    "pill.ai": "Agents IA",
    "work.tagline": "Références",
    "work.title": "Projets récents à impact.",
    "work.one.title": "Gavinpreet Constructions Ltd",
    "work.one.body": "Site vitrine responsive présentant chantiers, services et certifications sécurité, avec génération de leads.",
    "work.one.m1": "Galerie de projets avec demande de devis",
    "work.one.m2": "Hébergement optimisé et sécurisé",
    "work.one.sector": "Construction",
    "work.one.tag": "Refonte de site",
    "work.two.title": "Shubh Car Detailing & Customization Ltd",
    "work.two.body": "Site de services et de réservation avec offres claires, avant/après et routage des demandes.",
    "work.two.m1": "Réservation en ligne avec menus de services",
    "work.two.m2": "Routage des leads prêt pour CRM",
    "work.two.sector": "Automobile",
    "work.two.tag": "Site de réservation",
    "work.three.title": "North America Construction Ltd",
    "work.three.body": "Site de services mettant en avant capacités commerciales, conformité et réalisations.",
    "work.three.m1": "Téléchargement de dossiers d’appel d’offres et routage contact",
    "work.three.m2": "Zones de service sur carte",
    "work.three.sector": "Infrastructure",
    "work.three.tag": "Ops terrain",
    "work.four.title": "The Browntales",
    "work.four.body": "Site d’organisateur d’événements avec offres, événements passés et formulaires simplifiés.",
    "work.four.m1": "Landing pages orientées storytelling",
    "work.four.m2": "Capture de leads compatible calendrier",
    "work.four.sector": "Événements",
    "work.four.tag": "Marque & site",
    "about.tagline": "Mission & valeurs",
    "about.title": "Technologues pragmatiques, rigueur entreprise.",
    "about.body": "Mission : fournir des solutions IT innovantes, évolutives et sécurisées qui fluidifient les opérations, améliorent l’expérience client et soutiennent la croissance.",
    "about.values.title": "Valeurs clés",
    "about.values.li1": "Centré client et communication claire.",
    "about.values.li2": "Innovation avec intégrité et transparence.",
    "about.values.li3": "Développement orienté qualité, sécurité par défaut.",
    "about.values.li4": "Agile et adaptable, avec jalons mesurables.",
    "about.stats.one": "Ancienneté moyenne des leads",
    "about.stats.two.label": "Pods",
    "about.stats.two": "PM + Eng + Design sur chaque mission",
    "about.stats.three": "Support et astreinte 24/7",
    "about.stats.four.label": "Certifiés",
    "about.stats.four": "AWS, GCP, Azure, Kubernetes, Terraform",
    "engagement.tagline": "Modèle d’engagement",
    "engagement.title": "Pensé pour livrer de la valeur vite.",
    "engagement.one.title": "Discovery & blueprint",
    "engagement.one.body": "Objectifs, options d’architecture et risques cartographiés pour une delivery prévisible.",
    "engagement.two.title": "Build & iterate",
    "engagement.two.body": "Sprints avec démos hebdo, seuils de performance et contrôles sécurité.",
    "engagement.three.title": "Lancement & support",
    "engagement.three.body": "Handover, formation et astreinte pour une équipe sereine après la mise en prod.",
    "strategy.tagline": "Marque & go-to-market",
    "strategy.title": "Tout pour paraître crédible dès le jour 1.",
    "strategy.body": "Brand, portfolio et croissance packagés pour un lancement mémorable et mesurable.",
    "strategy.assets.title": "Checklist",
    "strategy.assets.li1": "Logo et palette de marque",
    "strategy.assets.li2": "Site web et portfolio de cas clients",
    "strategy.assets.li3": "Deck de vente et de pitch",
    "strategy.assets.li4": "Présence sur les réseaux sociaux",
    "strategy.gtm.title": "Plan de lancement",
    "strategy.gtm.li1": "Lancer le site et du contenu optimisé SEO",
    "strategy.gtm.li2": "Plateformes freelance et prospection à froid",
    "strategy.gtm.li3": "Événements tech, partenariats et blogging",
    "strategy.gtm.li4": "Optimisation continue avec analytics",
    "cta.tagline": "Parlons-en",
    "cta.title": "Prêt pour une feuille de route IT plus sereine ?",
    "cta.body": "Expliquez-nous votre projet. Nous renverrons un plan pragmatique sous 48h.",
    "form.name": "Nom",
    "form.email": "Email professionnel",
    "form.summary": "Résumé du projet",
    "form.submit": "Envoyer le message",
    "form.disclaimer": "En soumettant, vous acceptez d’être contacté à propos de votre projet. Pas de spam.",
    "form.name.placeholder": "Alex Morgan",
    "form.email.placeholder": "vous@entreprise.com",
    "form.summary.placeholder": "Migration cloud, nouveau produit ou besoins de support",
    "form.success": "Merci ! Nous avons bien reçu votre message.",
    "form.error": "Un problème est survenu. Merci de réessayer.",
    "form.sending": "Envoi en cours...",
    "footer.body": "Studio IT et IA indépendant, livrant infrastructures, produits et support avec rigueur entreprise.",
    "footer.copy": "© 2026 codzec Innovations",
    "footer.legal": "Confidentialité • Conditions",
    "pill.assets": "Actifs de marque",
    "pill.gtm": "Go-to-market",
  },
};

const setLanguage = (lang) => {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });
  if (langToggle) {
    const isFr = lang === "fr";
    langToggle.setAttribute("aria-pressed", isFr.toString());
    langToggle.textContent = isFr ? "EN" : "FR";
    langToggle.setAttribute("aria-label", isFr ? "Switch language to English" : "Switch language to French");
  }
};

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.lang || "en";
    const next = current === "en" ? "fr" : "en";
    setLanguage(next);
  });
}

setLanguage(document.documentElement.dataset.lang || "en");

const form = document.querySelector('form[name="contact"]');
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = form.querySelector(".form__status");
    const submitBtn = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    if (submitBtn) submitBtn.disabled = true;
    if (status) status.textContent = translations[document.documentElement.dataset.lang || "en"]["form.sending"] || "Sending...";

    try {
      const res = await fetch("/", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Network error");
      if (status) {
        status.classList.remove("error");
        status.textContent = translations[document.documentElement.dataset.lang || "en"]["form.success"] || "Thanks! We received your message.";
      }
      form.reset();
    } catch (err) {
      if (status) {
        status.classList.add("error");
        status.textContent = translations[document.documentElement.dataset.lang || "en"]["form.error"] || "There was an issue. Please try again.";
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
