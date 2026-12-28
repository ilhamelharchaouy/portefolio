import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react';
import {
  SHARED_PROFILE,
  type Locale,
  type PortfolioLocaleData,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  projectIndex: number;
  totalProjects: number;
  locale: Locale;
  labels: PortfolioLocaleData['projects']['modal'];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  projectIndex,
  totalProjects,
  locale,
  labels,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const isFr = locale === 'fr';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 dark:border-navy-700 bg-white/95 dark:bg-navy-900/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {labels.kickerPrefix} · {String(projectIndex + 1).padStart(2, '0')} /{' '}
              {String(totalProjects).padStart(2, '0')} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-semibold tracking-tight text-navy-900 dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.closeAria}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 hover:text-navy-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <ProjectArtwork projectId={project.id} locale={locale} />

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {project.category}
            </p>
            <p className="mt-1 text-base font-medium text-navy-900 dark:text-slate-100">
              {project.subtitle}
            </p>
          </div>

          <dl className="divide-y divide-slate-200 dark:divide-navy-700 border-t border-b border-slate-200 dark:border-navy-700">
            <div className="py-4">
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {labels.contextLabel}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {project.context}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {labels.roleLabel}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {project.role}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {labels.highlightsLabel}
              </dt>
              <dd className="mt-1.5">
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-500 select-none">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {labels.techLabel}
              </dt>
              <dd className="mt-1.5 text-sm text-navy-900 dark:text-slate-100">
                {project.technologies.join(' · ')}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {labels.resultLabel}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {project.result}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {project.githubUrl || project.demoUrl ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-navy-600 px-4 py-2 text-sm font-medium text-navy-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    <span>{labels.sourceCode}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-navy-950 hover:bg-navy-700 dark:hover:bg-slate-200 transition-colors"
                  >
                    <span>{labels.liveDemo}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <a
                href={`mailto:${SHARED_PROFILE.contact.email}?subject=${encodeURIComponent(
                  `${labels.mailSubjectPrefix} ${project.title}`
                )}`}
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 dark:bg-white px-4 py-2.5 text-sm font-medium text-white dark:text-navy-950 hover:bg-navy-700 dark:hover:bg-slate-200 transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{labels.discussProject}</span>
              </a>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label={isFr ? 'Projet précédent' : 'Previous project'}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-navy-700 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{isFr ? 'Précédent' : 'Prev'}</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label={isFr ? 'Projet suivant' : 'Next project'}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-navy-700 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">{isFr ? 'Suivant' : 'Next'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
