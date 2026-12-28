import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Cpu,
  Download,
  GraduationCap,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSpotlightCard } from './components/HeroSpotlightCard';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import { CertIssuerBadge, ServiceNowMark, TECH_LOGOS } from './components/TechLogos';
import aboutWorkspaceImg from './assets/images/about_dev_workspace_1798026680186.jpg';
import {
  PORTFOLIO_CONTENT,
  SHARED_PROFILE,
  type Locale,
  type ProjectItem,
} from './data/portfolio';

type SkillFilter = 'all' | 'dev' | 'ai-data' | 'tools';

const MARQUEE_ITEMS = [
  'Java',
  'Spring Boot',
  'Angular',
  'Laravel',
  'ServiceNow CSA',
  'Spring AI',
  'LangChain',
  'RAG & Agentic RAG',
  'MCP Protocol',
  'PostgreSQL',
  'MySQL',
  'Tailwind CSS',
  'UML & Merise',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'fr';
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch {
      // Stockage indisponible
    }
    return 'fr';
  });

  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [certFilter, setCertFilter] = useState<string>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectItem['id'] | null>(null);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const content = PORTFOLIO_CONTENT[locale];
  const isFr = locale === 'fr';

  const projectItems = content.projects.items;
  const [featuredProject, ...secondaryProjects] = projectItems;

  const selectedProjectIndex = selectedProjectId
    ? projectItems.findIndex((item) => item.id === selectedProjectId)
    : -1;
  const selectedProject =
    selectedProjectIndex >= 0 ? projectItems[selectedProjectIndex] : null;

  const skillFilters: Array<{ id: SkillFilter; label: string }> = isFr
    ? [
        { id: 'all', label: 'Toutes' },
        { id: 'dev', label: 'Développement' },
        { id: 'ai-data', label: 'IA & Données' },
        { id: 'tools', label: 'Outils & Méthodes' },
      ]
    : [
        { id: 'all', label: 'All' },
        { id: 'dev', label: 'Development' },
        { id: 'ai-data', label: 'AI & Data' },
        { id: 'tools', label: 'Tools & Methods' },
      ];

  const visibleSkillCategories = useMemo(() => {
    const indexed = content.skills.categories.map((cat, idx) => ({
      ...cat,
      index: idx,
    }));
    if (skillFilter === 'all') return indexed;
    if (skillFilter === 'dev') return indexed.filter((c) => c.index <= 2);
    if (skillFilter === 'ai-data') return indexed.filter((c) => c.index === 3 || c.index === 4);
    return indexed.filter((c) => c.index >= 5);
  }, [content.skills.categories, skillFilter]);

  const serviceNowCerts = useMemo(
    () =>
      content.education.certifications.filter((cert) =>
        cert.issuer.toLowerCase().includes('servicenow')
      ),
    [content.education.certifications]
  );

  const certDomains = useMemo(() => {
    const unique = Array.from(new Set(content.education.certifications.map((c) => c.domain)));
    return ['all', ...unique];
  }, [content.education.certifications]);

  const visibleCertifications = useMemo(() => {
    if (certFilter === 'all') return content.education.certifications;
    return content.education.certifications.filter((c) => c.domain === certFilter);
  }, [content.education.certifications, certFilter]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
      } catch {
        // Stockage indisponible
      }
      return next;
    });
  };

  const handleChangeLocale = (next: Locale) => {
    setLocale(next);
    setCertFilter('all');
    try {
      localStorage.setItem('portfolio-lang', next);
    } catch {
      // Stockage indisponible
    }
  };

  const handlePrevProject = () => {
    if (selectedProjectIndex < 0) return;
    const prevIdx = (selectedProjectIndex - 1 + projectItems.length) % projectItems.length;
    setSelectedProjectId(projectItems[prevIdx].id);
  };

  const handleNextProject = () => {
    if (selectedProjectIndex < 0) return;
    const nextIdx = (selectedProjectIndex + 1) % projectItems.length;
    setSelectedProjectId(projectItems[nextIdx].id);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.pageTitle;
  }, [locale, content.pageTitle]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sectionIds = [
      'accueil',
      'a-propos',
      'competences',
      'projets',
      'experiences',
      'formation',
      'contact',
    ];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return () => sectionObserver.disconnect();
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-navy-900 dark:bg-navy-950 dark:text-slate-100 transition-colors duration-200">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {content.skipToContent}
      </a>

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        locale={locale}
        onChangeLocale={handleChangeLocale}
        activeSection={activeSection}
        labels={content.nav}
      />

      <main id="contenu-principal" className="pt-16">
        {/* HERO GRAND FORMAT BLEU NUIT */}
        <section
          id="accueil"
          className="relative overflow-hidden bg-gradient-to-br from-[#050B16] via-[#0B1C38] to-[#0E2447] text-white"
        >
          {/* Halo cobalt & lueur dorée discrète */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-[-10%] h-[460px] w-[460px] rounded-full bg-blue-600/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-120px] right-[-5%] h-[420px] w-[420px] rounded-full bg-gold-400/12 blur-3xl"
          />
          {/* Trame architecturale lumineuse */}
          <div aria-hidden="true" className="hero-mesh-grid pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24 lg:px-8 lg:pb-24 lg:pt-28">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Colonne typographique monumentale */}
              <div className="lg:col-span-7">
                <p className="hero-enter font-mono text-xs font-medium tracking-wide text-gold-400">
                  {content.hero.kicker}
                </p>

                <h1 className="hero-enter hero-enter-delay-1 mt-5 font-display text-[clamp(3rem,6.6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-white">
                  {SHARED_PROFILE.fullName}
                </h1>

                <p className="hero-enter hero-enter-delay-2 mt-4 font-display text-xl sm:text-2xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-400 to-gold-400">
                  {isFr
                    ? 'Applications web modernes, architecture Full Stack & ServiceNow'
                    : 'Modern web engineering, Full Stack architecture & ServiceNow'}
                </p>

                <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base sm:text-[17px] leading-[1.7] text-slate-300">
                  {content.hero.lead}
                </p>

                <div className="hero-enter hero-enter-delay-3 mt-10 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projets"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(37,99,235,0.65)] hover:bg-blue-500 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>{content.hero.ctaProjects}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap"
                  >
                    {content.hero.ctaContact}
                  </a>

                  <a
                    href={SHARED_PROFILE.cvUrl}
                    download={SHARED_PROFILE.cvDownloadName}
                    className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-slate-200 hover:text-gold-400 transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-gold-400 whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{content.hero.ctaCv}</span>
                  </a>
                </div>
              </div>

              {/* Carte interactive 3 onglets */}
              <div className="hero-enter hero-enter-delay-2 lg:col-span-5">
                <HeroSpotlightCard locale={locale} hero={content.hero} />
              </div>
            </div>

            {/* Ligne de repères factuels */}
            <dl className="hero-enter hero-enter-delay-3 mt-16 grid grid-cols-2 gap-y-6 border-t border-white/12 pt-8 md:grid-cols-4 md:divide-x md:divide-white/12">
              {content.hero.facts.map((fact, idx) => (
                <div key={fact.label} className={idx === 0 ? 'pr-6' : 'pr-6 md:px-6'}>
                  <dt className="text-xs font-medium text-slate-400">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* BANDEAU DÉFILANT (Technologies & Spécialités) */}
        <div
          aria-hidden="true"
          className="marquee-wrapper overflow-hidden border-y border-white/10 bg-[#071120] py-4 text-slate-200"
        >
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center gap-8 px-6 font-display text-sm font-semibold tracking-wide whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-400/80" />
              </span>
            ))}
          </div>
        </div>

        {/* 01. À PROPOS */}
        <section
          id="a-propos"
          className="border-b border-slate-200 dark:border-navy-700/70 bg-slate-50 dark:bg-navy-900/45 py-20 lg:py-28"
        >
          <div className="reveal mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                  {content.about.index}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 dark:text-white">
                  {content.about.heading}
                </h2>
                <div aria-hidden="true" className="mt-5 h-[2px] w-14 bg-gradient-to-r from-blue-600 to-gold-400" />
              </div>

              <div className="lg:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.72] text-slate-700 dark:text-slate-300">
                {content.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[66ch]">
                    {paragraph}
                  </p>
                ))}

                <div className="pt-4">
                  <a
                    href={SHARED_PROFILE.cvUrl}
                    download={SHARED_PROFILE.cvDownloadName}
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 dark:bg-white px-5 py-3 text-sm font-medium text-white dark:text-navy-950 hover:bg-blue-700 dark:hover:bg-slate-200 transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{content.about.cvButton}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Photographie éditoriale d'espace de travail */}
            <figure className="mt-14 overflow-hidden rounded-2xl border border-slate-200 dark:border-navy-700 bg-navy-900 shadow-[0_24px_60px_-28px_rgba(10,23,44,0.3)]">
              <div className="aspect-[16/7] w-full overflow-hidden">
                {!aboutImgFailed ? (
                  <img
                    src={aboutWorkspaceImg}
                    alt={
                      isFr
                        ? 'Espace de travail minimaliste de développement logiciel'
                        : 'Minimalist software engineering workspace'
                    }
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setAboutImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-900 to-navy-700 p-8 text-center">
                    <p className="font-display text-lg font-medium text-white/90">
                      {SHARED_PROFILE.fullName} — Full Stack & ServiceNow
                    </p>
                  </div>
                )}
              </div>
            </figure>
          </div>
        </section>

        {/* 02. COMPÉTENCES (Logos grand format + Spotlight IA + Registre filtrable) */}
        <section
          id="competences"
          className="border-b border-slate-200 dark:border-navy-700/70 bg-white dark:bg-navy-950 py-20 lg:py-28"
        >
          <div className="reveal mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                  {content.skills.index}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 dark:text-white">
                  {content.skills.heading}
                </h2>
              </div>

              <div
                role="tablist"
                aria-label={isFr ? 'Filtrer les catégories de compétences' : 'Filter skill categories'}
                className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-900 p-1"
              >
                {skillFilters.map((tab) => {
                  const active = skillFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSkillFilter(tab.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-navy-900 text-white shadow-xs dark:bg-blue-600 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Galerie de logos technologiques expressive */}
            <div
              aria-label={isFr ? 'Logos des principales technologies' : 'Core technology logos'}
              className="mt-12 grid grid-cols-3 gap-3.5 sm:grid-cols-6 lg:grid-cols-9"
            >
              {TECH_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/70 px-2 py-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40 dark:hover:border-blue-400/50 hover:bg-white dark:hover:bg-navy-800 hover:shadow-[0_14px_30px_-16px_rgba(37,99,235,0.3)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center transition-transform duration-200 group-hover:scale-110">
                    {logo.render()}
                  </div>
                  <span className="truncate w-full text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Mise en avant IA & Generative AI */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-800 dark:border-navy-700 bg-gradient-to-r from-[#060E1C] via-[#0C2040] to-[#112B54] p-6 sm:p-8 text-white">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-lg">
                  <div className="flex items-center gap-2 text-gold-400">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium">
                      {isFr ? 'Spécialisation explorée' : 'Applied focus area'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                    {isFr ? 'IA Générative & Applications Métiers' : 'Generative AI & Business Applications'}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-slate-200">
                  Spring AI · LangChain · LLM · RAG · Agentic RAG · Semantic Search · Embeddings ·
                  AI Agents · Tool Calling · MCP Server/Client · pgvector
                </p>
              </div>
            </div>

            {/* Registre détaillé numéroté */}
            <div className="mt-12 divide-y divide-slate-200 dark:divide-navy-700/80 border-t border-b border-slate-200 dark:border-navy-700/80">
              {visibleSkillCategories.map((category) => (
                <div
                  key={category.title}
                  className="grid gap-3 py-5 transition-colors hover:bg-slate-50/70 dark:hover:bg-navy-900/40 md:grid-cols-12 md:gap-8 md:px-3 md:py-6"
                >
                  <div className="flex items-baseline gap-3 md:col-span-4">
                    <span className="font-mono text-xs tabular-nums font-semibold text-blue-600 dark:text-blue-400">
                      {String(category.index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                      {category.title}
                    </h3>
                  </div>
                  <p className="md:col-span-8 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {category.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {content.skills.softSkillsHeading}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {content.skills.softSkills.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {content.skills.languagesHeading}
                </h3>
                <dl className="mt-3 grid grid-cols-3 gap-4">
                  {content.skills.languages.map((lang) => (
                    <div key={lang.name}>
                      <dt className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                        {lang.name}
                      </dt>
                      <dd className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                        {lang.level}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 03. PROJETS (Galerie grand format à fort impact visuel) */}
        <section
          id="projets"
          className="border-b border-slate-200 dark:border-navy-700/70 bg-slate-50 dark:bg-navy-900/45 py-20 lg:py-28"
        >
          <div className="reveal mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                  {content.projects.index}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 dark:text-white">
                  {content.projects.heading}
                </h2>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {content.projects.hint}
              </p>
            </div>

            <div className="mt-12 space-y-8">
              {/* Projet vedette en carte sombre contrastée */}
              {featuredProject && (
                <article className="group overflow-hidden rounded-2xl border border-navy-800 dark:border-navy-700 bg-gradient-to-br from-[#071120] via-[#0B1D39] to-[#112A52] p-5 sm:p-7 text-white shadow-[0_28px_60px_-28px_rgba(5,11,22,0.55)] transition-all duration-300 hover:-translate-y-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(featuredProject.id)}
                    className="grid w-full items-stretch gap-7 text-left lg:grid-cols-12 lg:gap-10 cursor-pointer focus-visible:rounded-xl"
                  >
                    <div className="lg:col-span-7">
                      <ProjectArtwork projectId={featuredProject.id} locale={locale} featured />
                    </div>

                    <div className="flex flex-col justify-between py-1 lg:col-span-5">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs tabular-nums font-medium text-gold-400">
                            01 · {content.projects.featuredLabel}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-slate-400">
                            {featuredProject.year}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors">
                          {featuredProject.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-medium text-slate-300/90">
                          {featuredProject.category}
                        </p>

                        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                          {featuredProject.summary}
                        </p>

                        <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-sm text-slate-200">
                          {featuredProject.highlights.map((item, idx) => (
                            <li key={idx} className="flex gap-2.5">
                              <span aria-hidden="true" className="text-gold-400 select-none">
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                        <p className="text-xs leading-relaxed text-slate-400">
                          {featuredProject.technologies.join(' · ')}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-gold-400 transition-colors shrink-0">
                          <span>{content.projects.viewDetails}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              )}

              {/* Deux projets secondaires */}
              <div className="grid gap-8 md:grid-cols-2">
                {secondaryProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 p-5 sm:p-6 shadow-[0_14px_40px_-28px_rgba(10,23,44,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 dark:hover:border-blue-400/50 hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.25)]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:rounded-xl"
                    >
                      <ProjectArtwork projectId={project.id} locale={locale} />

                      <div className="mt-6 flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-xs tabular-nums font-semibold text-blue-600 dark:text-blue-400">
                            {String(idx + 2).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-navy-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                            {project.title}
                          </h3>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
                          {project.year}
                        </span>
                      </div>

                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {project.category}
                      </p>

                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>

                      <div className="mt-auto pt-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-navy-700/80 pt-4">
                          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {project.technologies.join(' · ')}
                          </p>
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors shrink-0">
                            <span>{content.projects.viewDetails}</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04. EXPÉRIENCES (chronologie sculpturale) */}
        <section
          id="experiences"
          className="border-b border-slate-200 dark:border-navy-700/70 bg-white dark:bg-navy-950 py-20 lg:py-28"
        >
          <div className="reveal mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                {content.experiences.index}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 dark:text-white">
                {content.experiences.heading}
              </h2>
            </div>

            <ol className="relative mt-12 space-y-6">
              {content.experiences.items.map((experience) => (
                <li
                  key={experience.id}
                  className="group relative grid gap-5 rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-slate-50/60 dark:bg-navy-900/50 p-6 sm:p-8 transition-all duration-200 hover:border-blue-500/40 dark:hover:border-blue-400/45 hover:bg-white dark:hover:bg-navy-900 hover:shadow-[0_18px_40px_-28px_rgba(10,23,44,0.28)] md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                      {experience.period}
                    </p>
                    <p className="mt-2 font-display text-lg font-semibold text-navy-900 dark:text-white">
                      {experience.company}
                    </p>
                    {experience.location && (
                      <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                        {experience.location}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-navy-900 dark:text-white">
                      {experience.role}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {experience.missions.map((mission, mIdx) => (
                        <li key={mIdx} className="flex gap-3">
                          <span aria-hidden="true" className="text-blue-600 dark:text-blue-400 select-none">
                            —
                          </span>
                          <span>{mission}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05. FORMATION ET CERTIFICATIONS (Spotlight ServiceNow) */}
        <section
          id="formation"
          className="border-b border-slate-200 dark:border-navy-700/70 bg-slate-50 dark:bg-navy-900/45 py-20 lg:py-28"
        >
          <div className="reveal mx-auto max-w-6xl px-6 lg:px-8">
            {/* Cartes phares ServiceNow */}
            <div className="mb-14">
              <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                {content.education.certIndex} · ServiceNow
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {serviceNowCerts.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-navy-800/15 dark:border-navy-700 bg-gradient-to-br from-[#0A172C] to-[#122B50] p-5 text-white shadow-lg"
                  >
                    <ServiceNowMark className="h-10 w-10 shrink-0" />
                    <div>
                      <p className="font-display text-sm font-semibold leading-snug text-white">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-xs text-gold-400">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Formation */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                  {content.education.index}
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-navy-900 dark:text-blue-300" aria-hidden="true" />
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-white">
                    {content.education.heading}
                  </h2>
                </div>

                <ol className="mt-8 divide-y divide-slate-200 dark:divide-navy-700/80 border-t border-b border-slate-200 dark:border-navy-700/80">
                  {content.education.items.map((edu) => (
                    <li key={edu.degree} className="py-6">
                      <p className="font-mono text-xs tabular-nums font-medium text-slate-500 dark:text-slate-400">
                        {edu.period} · {edu.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-navy-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {edu.institution}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Toutes les certifications */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tabular-nums font-medium text-blue-700 dark:text-blue-400">
                      {content.education.certIndex}
                    </p>
                    <div className="mt-2 flex items-center gap-2.5">
                      <Award className="h-5 w-5 text-navy-900 dark:text-blue-300" aria-hidden="true" />
                      <h2 className="font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-white">
                        {content.education.certHeading}
                      </h2>
                    </div>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label={isFr ? 'Filtrer les certifications' : 'Filter certifications'}
                  className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-200 dark:border-navy-700/80"
                >
                  {certDomains.map((domain) => {
                    const active = certFilter === domain;
                    const label = domain === 'all' ? (isFr ? 'Toutes' : 'All') : domain;
                    return (
                      <button
                        key={domain}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCertFilter(domain)}
                        className={`relative pb-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:transition-[width] after:duration-200 ${
                          active
                            ? 'text-navy-900 dark:text-white after:w-full after:bg-blue-600 dark:after:bg-blue-400'
                            : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white after:w-0'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <ul className="divide-y divide-slate-200 dark:divide-navy-700/80 border-b border-slate-200 dark:border-navy-700/80">
                  {visibleCertifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex items-center gap-3.5 py-4 transition-colors hover:bg-white dark:hover:bg-navy-900/60 sm:px-2"
                    >
                      <CertIssuerBadge issuer={cert.issuer} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm sm:text-[15px] font-medium text-navy-900 dark:text-slate-100">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {cert.issuer} · {cert.domain}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 06. CONTACT */}
        <ContactSection labels={content.contact} />
      </main>

      {/* PIED DE PAGE */}
      <footer className="border-t border-white/10 bg-[#050B16] py-8 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-sm lg:px-8">
          <p>© 2026 {SHARED_PROFILE.fullName}. {content.footer.rights}</p>
          <div className="flex items-center gap-6">
            <a
              href={SHARED_PROFILE.cvUrl}
              download={SHARED_PROFILE.cvDownloadName}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {content.footer.downloadCv}
            </a>
            <a
              href="#accueil"
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors whitespace-nowrap"
            >
              <span>{content.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        projectIndex={selectedProjectIndex}
        totalProjects={projectItems.length}
        locale={locale}
        labels={content.projects.modal}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </div>
  );
}
