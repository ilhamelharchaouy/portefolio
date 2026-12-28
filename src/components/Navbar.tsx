import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { SHARED_PROFILE, type Locale, type PortfolioLocaleData } from '../data/portfolio';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  activeSection: string;
  labels: PortfolioLocaleData['nav'];
}

export function Navbar({
  isDark,
  onToggleTheme,
  locale,
  onChangeLocale,
  activeSection,
  labels,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const navLinks = [
    { id: 'a-propos', href: '#a-propos', label: labels.about },
    { id: 'competences', href: '#competences', label: labels.skills },
    { id: 'projets', href: '#projets', label: labels.projects },
    { id: 'experiences', href: '#experiences', label: labels.experiences },
    { id: 'formation', href: '#formation', label: labels.education },
  ];

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Quand on est tout en haut sur le hero bleu nuit, la barre s'harmonise en sombre élégant
  const onHeroTop = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
        onHeroTop
          ? 'bg-navy-950/75 border-white/10 text-white backdrop-blur-md'
          : 'bg-white/95 dark:bg-navy-950/95 border-slate-200/90 dark:border-navy-700/80 text-navy-900 dark:text-slate-100 backdrop-blur-md shadow-xs'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 lg:px-8">
        {/* Zone 1 : Nom seul (une seule ligne) */}
        <a
          href="#accueil"
          className={`font-display text-base font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            onHeroTop ? 'text-white' : 'text-navy-900 dark:text-white'
          }`}
        >
          {SHARED_PROFILE.fullName}
        </a>

        {/* Zone 2 : Navigation principale */}
        <nav
          aria-label={labels.mainNavLabel}
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:transition-[width] after:duration-200 ${
                  onHeroTop
                    ? isActive
                      ? 'text-white after:w-full after:bg-gold-400'
                      : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full after:bg-blue-400'
                    : isActive
                    ? 'text-navy-900 dark:text-white after:w-full after:bg-blue-600 dark:after:bg-blue-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white after:w-0 hover:after:w-full after:bg-blue-600/60 dark:after:bg-blue-400/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : Langue, thème et action principale */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={labels.langSwitchLabel}
            className={`inline-flex h-9 items-center rounded-lg border p-0.5 shrink-0 transition-colors ${
              onHeroTop
                ? 'border-white/15 bg-white/[0.06]'
                : 'border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-900'
            }`}
          >
            <button
              type="button"
              onClick={() => onChangeLocale('fr')}
              aria-pressed={locale === 'fr'}
              className={`h-full rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                locale === 'fr'
                  ? onHeroTop
                    ? 'bg-white text-navy-950'
                    : 'bg-navy-900 text-white dark:bg-white dark:text-navy-950'
                  : onHeroTop
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLocale('en')}
              aria-pressed={locale === 'en'}
              className={`h-full rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                locale === 'en'
                  ? onHeroTop
                    ? 'bg-white text-navy-950'
                    : 'bg-navy-900 text-white dark:bg-white dark:text-navy-950'
                  : onHeroTop
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? labels.lightMode : labels.darkMode}
            title={isDark ? labels.lightMode : labels.darkMode}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer shrink-0 ${
              onHeroTop
                ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/15'
                : 'border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800'
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <a
            href="#contact"
            className={`hidden sm:inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              onHeroTop
                ? 'bg-blue-600 text-white hover:bg-blue-500'
                : 'bg-navy-900 dark:bg-white text-white dark:text-navy-950 hover:bg-blue-700 dark:hover:bg-slate-200'
            }`}
          >
            {labels.contact}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
            className={`inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer shrink-0 ${
              onHeroTop
                ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/15'
                : 'border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Barre fine de progression de lecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-blue-500 via-blue-400 to-gold-400 transition-transform duration-100"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 px-6 pb-6 pt-3 shadow-xl"
        >
          <nav aria-label={labels.mobileNavLabel} className="flex flex-col divide-y divide-slate-100 dark:divide-navy-800">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3 text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-navy-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-base font-medium text-navy-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
            >
              {labels.contact}
            </a>
          </nav>
          <a
            href={SHARED_PROFILE.cvUrl}
            download={SHARED_PROFILE.cvDownloadName}
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 dark:bg-white px-4 py-3 text-sm font-medium text-white dark:text-navy-950 transition-colors"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{labels.downloadCv}</span>
          </a>
        </div>
      )}
    </header>
  );
}
