import { useState, type MouseEvent } from 'react';
import { Award, Code2, Download, Layers } from 'lucide-react';
import { SHARED_PROFILE, type Locale, type PortfolioLocaleData } from '../data/portfolio';
import { ServiceNowMark, TECH_LOGOS } from './TechLogos';

interface HeroSpotlightCardProps {
  locale: Locale;
  hero: PortfolioLocaleData['hero'];
}

type CardTab = 'overview' | 'stack' | 'certs';

export function HeroSpotlightCard({ locale, hero }: HeroSpotlightCardProps) {
  const [tab, setTab] = useState<CardTab>('overview');
  const [glow, setGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const isFr = locale === 'fr';

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setGlow({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const tabs: Array<{ id: CardTab; label: string; icon: typeof Layers }> = isFr
    ? [
        { id: 'overview', label: 'Profil', icon: Layers },
        { id: 'stack', label: 'Stack', icon: Code2 },
        { id: 'certs', label: 'Certifs', icon: Award },
      ]
    : [
        { id: 'overview', label: 'Overview', icon: Layers },
        { id: 'stack', label: 'Stack', icon: Code2 },
        { id: 'certs', label: 'Certs', icon: Award },
      ];

  const featuredLogos = TECH_LOGOS.slice(0, 9);

  return (
    <aside
      aria-label={hero.dossierTitle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] text-white backdrop-blur-xl shadow-[0_32px_80px_-24px_rgba(0,0,0,0.7)]"
    >
      {/* Lueur subtile suivant le curseur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, rgba(96, 165, 250, 0.2), transparent 65%)`,
        }}
      />

      <div className="relative p-6 sm:p-7">
        {/* En-tête monogramme + sélecteur interactif */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/40 bg-gradient-to-br from-navy-800 to-navy-950 font-display text-base font-bold tracking-wider text-gold-400 shadow-inner"
            >
              IE
            </span>
            <div>
              <p className="font-mono text-[11px] text-blue-300">
                {hero.dossierSubtitle}
              </p>
              <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                {hero.dossierTitle}
              </h2>
            </div>
          </div>
        </div>

        {/* Onglets interactifs */}
        <div
          role="tablist"
          aria-label={isFr ? 'Sections de la fiche profil' : 'Profile card sections'}
          className="mt-6 grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-navy-950/60 p-1"
        >
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Contenu dynamique */}
        <div className="mt-5 min-h-[245px]">
          {tab === 'overview' && (
            <dl className="divide-y divide-white/10">
              {hero.dossierRows.map((row) => (
                <div key={row.label} className="py-3">
                  <dt className="text-[11px] font-medium text-slate-400">{row.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {tab === 'stack' && (
            <div>
              <p className="text-xs text-slate-300">
                {isFr
                  ? 'Principales technologies maîtrisées au quotidien :'
                  : 'Core technologies used across web and enterprise projects:'}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {featuredLogos.map((logo) => (
                  <div
                    key={logo.name}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-navy-950/55 px-2 py-3 transition-colors hover:border-blue-400/50 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-7 w-7 items-center justify-center">
                      {logo.render()}
                    </div>
                    <span className="w-full truncate text-center text-[11px] font-medium text-slate-200">
                      {logo.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'certs' && (
            <ul className="divide-y divide-white/10">
              <li className="flex items-center gap-3 py-3.5">
                <ServiceNowMark className="h-9 w-9 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    ServiceNow Certified System Administrator (CSA)
                  </p>
                  <p className="text-xs text-slate-400">ServiceNow · Platform & ITSM</p>
                </div>
              </li>
              <li className="flex items-center gap-3 py-3.5">
                <ServiceNowMark className="h-9 w-9 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    CMDB Fundamentals & CSDM
                  </p>
                  <p className="text-xs text-slate-400">
                    {isFr ? 'Micro-certifications ServiceNow' : 'ServiceNow Micro-Certifications'}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 py-3.5">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1C4E80] font-display text-xs font-bold text-white"
                >
                  UH
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {isFr
                      ? 'Certificat en Intelligence Artificielle'
                      : 'Artificial Intelligence Certificate'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {isFr ? 'Université d’Helsinki' : 'University of Helsinki'}
                  </p>
                </div>
              </li>
            </ul>
          )}
        </div>
      </div>

      {/* Action CV directe intégrée */}
      <a
        href={SHARED_PROFILE.cvUrl}
        download={SHARED_PROFILE.cvDownloadName}
        className="relative flex items-center justify-between border-t border-white/10 bg-white/[0.04] px-6 py-4 text-sm font-medium text-white hover:bg-blue-600/90 transition-colors sm:px-7"
      >
        <span>{hero.ctaCv}</span>
        <Download className="h-4 w-4 text-gold-400" aria-hidden="true" />
      </a>
    </aside>
  );
}
