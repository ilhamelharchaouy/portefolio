import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, Phone } from 'lucide-react';
import { SHARED_PROFILE, type PortfolioLocaleData } from '../data/portfolio';
import { GitHubLogo, LinkedInLogo } from './TechLogos';

type CopyKey = 'email' | 'phone' | 'linkedin' | 'github' | 'draft';

interface ContactSectionProps {
  labels: PortfolioLocaleData['contact'];
}

export function ContactSection({ labels }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftReady, setDraftReady] = useState(false);

  const copyText = async (value: string, key: CopyKey) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = subject.trim() || `${labels.form.mailSubjectFallback} — ${name.trim()}`;
    const mailBody = [
      message.trim(),
      '',
      '—',
      `${labels.form.nameLine} : ${name.trim()}`,
      `${labels.form.emailLine} : ${senderEmail.trim()}`,
    ].join('\n');
    return `mailto:${SHARED_PROFILE.contact.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError(labels.form.errorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError(labels.form.errorEmail);
      return;
    }
    setError('');
    setDraftReady(true);
    window.location.href = buildMailtoHref();
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-900 dark:bg-[#091529] py-20 lg:py-28 text-white"
    >
      {/* Accent lumineux très discret en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Colonne coordonnées */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs tabular-nums text-blue-300">
                {labels.index}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                {labels.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {labels.lead}
              </p>
            </div>

            <dl className="divide-y divide-white/10 border-t border-b border-white/10">
              {/* E-mail */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-slate-400">
                    {labels.emailLabel}
                  </dt>
                  <dd className="mt-0.5 truncate">
                    <a
                      href={`mailto:${SHARED_PROFILE.contact.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-blue-300 transition-colors"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="truncate">{SHARED_PROFILE.contact.email}</span>
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(SHARED_PROFILE.contact.email, 'email')}
                  aria-label={labels.copyEmailAria}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Téléphone */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-slate-400">
                    {labels.phoneLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${SHARED_PROFILE.contact.phoneHref}`}
                      className="inline-flex items-center gap-2 font-mono text-sm tabular-nums font-medium text-white hover:text-blue-300 transition-colors"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{SHARED_PROFILE.contact.phoneDisplay}</span>
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(SHARED_PROFILE.contact.phoneDisplay, 'phone')}
                  aria-label={labels.copyPhoneAria}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-slate-400">
                    {labels.linkedinLabel}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-white">
                    {SHARED_PROFILE.contact.linkedinUrl ? (
                      <a
                        href={SHARED_PROFILE.contact.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 hover:text-blue-300 transition-colors"
                      >
                        <LinkedInLogo className="h-4 w-4 shrink-0 text-slate-300" />
                        <span>{SHARED_PROFILE.contact.linkedinHandle}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        <LinkedInLogo className="h-4 w-4 shrink-0 text-slate-300" />
                        <span>{SHARED_PROFILE.contact.linkedinHandle}</span>
                      </span>
                    )}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(SHARED_PROFILE.contact.linkedinHandle, 'linkedin')}
                  aria-label={labels.copyLinkedinAria}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'linkedin' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-slate-400">
                    {labels.githubLabel}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-white">
                    {SHARED_PROFILE.contact.githubUrl ? (
                      <a
                        href={SHARED_PROFILE.contact.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 hover:text-blue-300 transition-colors"
                      >
                        <GitHubLogo className="h-4 w-4 shrink-0 text-slate-300" />
                        <span>{SHARED_PROFILE.contact.githubHandle}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        <GitHubLogo className="h-4 w-4 shrink-0 text-slate-300" />
                        <span>{SHARED_PROFILE.contact.githubHandle}</span>
                      </span>
                    )}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(SHARED_PROFILE.contact.githubHandle, 'github')}
                  aria-label={labels.copyGithubAria}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'github' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SHARED_PROFILE.cvUrl}
                download={SHARED_PROFILE.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-navy-950 hover:bg-slate-200 transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{labels.downloadCv}</span>
              </a>
              <a
                href={SHARED_PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span>{labels.viewPdf}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Formulaire de contact sur carte contrastée */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 dark:border-navy-700 bg-white dark:bg-navy-900 p-6 sm:p-8 text-navy-900 dark:text-slate-100 shadow-2xl"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-navy-900 dark:text-white">
                {labels.form.heading}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                {labels.form.hint}
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-navy-900 dark:text-slate-100"
                  >
                    {labels.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={labels.form.namePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-navy-600 bg-slate-50/70 dark:bg-navy-950 px-3.5 py-2.5 text-sm text-navy-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-navy-900 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-navy-950 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-navy-900 dark:text-slate-100"
                  >
                    {labels.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                    placeholder={labels.form.emailPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-navy-600 bg-slate-50/70 dark:bg-navy-950 px-3.5 py-2.5 text-sm text-navy-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-navy-900 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-navy-950 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-navy-900 dark:text-slate-100"
                >
                  {labels.form.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder={labels.form.subjectPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-navy-600 bg-slate-50/70 dark:bg-navy-950 px-3.5 py-2.5 text-sm text-navy-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-navy-900 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-navy-950 focus:outline-none transition-colors"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-navy-900 dark:text-slate-100"
                >
                  {labels.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={labels.form.messagePlaceholder}
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 dark:border-navy-600 bg-slate-50/70 dark:bg-navy-950 px-3.5 py-2.5 text-sm text-navy-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-navy-900 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-navy-950 focus:outline-none transition-colors"
                />
              </div>

              {error && (
                <p role="alert" className="mt-4 text-sm font-medium text-red-700 dark:text-red-400">
                  {error}
                </p>
              )}

              {draftReady && !error && (
                <div
                  role="status"
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800/70 px-4 py-3 text-sm text-slate-700 dark:text-slate-200"
                >
                  <span>{labels.form.draftReady}</span>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `${labels.form.subjectLabel} : ${subject || `${labels.form.mailSubjectFallback} — ${name}`}\n${labels.form.nameLine} : ${name} (${senderEmail})\n\n${message}`,
                        'draft'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-navy-600 bg-white dark:bg-navy-900 px-3 py-1.5 text-xs font-medium text-navy-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-navy-700 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === 'draft' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{labels.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{labels.form.copyMessage}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 dark:bg-white px-5 py-2.5 text-sm font-medium text-white dark:text-navy-950 hover:bg-navy-700 dark:hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{labels.form.submit}</span>
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {labels.form.recipientLabel} : {SHARED_PROFILE.contact.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
