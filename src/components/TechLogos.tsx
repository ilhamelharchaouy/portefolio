import type { ReactNode } from 'react';

export interface LogoEntry {
  name: string;
  render: () => ReactNode;
}

/**
 * Logos vectoriels autonomes (sans dépendance CDN externe)
 * couvrant les technologies, réseaux et organismes de certification du CV.
 */

export function LinkedInLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function GitHubLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function ServiceNowMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0B192C" />
      <path
        d="M16 7a9 9 0 0 0-7.07 14.57l2.6-2.6A5.33 5.33 0 1 1 20.47 19l2.6 2.57A9 9 0 0 0 16 7Z"
        fill="#FFFFFF"
      />
      <circle cx="16" cy="17.2" r="3.4" fill="#81B5A1" />
    </svg>
  );
}

export function CertIssuerBadge({ issuer }: { issuer: string }) {
  const lower = issuer.toLowerCase();

  if (lower.includes('servicenow')) {
    return <ServiceNowMark className="h-8 w-8 shrink-0" />;
  }

  if (lower.includes('helsinki')) {
    return (
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1C4E80] font-display text-[11px] font-bold tracking-tight text-white"
      >
        UH
      </span>
    );
  }

  if (lower.includes('udemy')) {
    return (
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A435F0] font-display text-sm font-bold text-white"
      >
        U
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 dark:bg-navy-700 font-mono text-[10px] font-semibold text-navy-900 dark:text-slate-100"
    >
      SQL
    </span>
  );
}

export const TECH_LOGOS: LogoEntry[] = [
  {
    name: 'Java',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          d="M12.5 22.8s-1.2.7.9 1c2.5.3 3.8.2 6.6-.3 0 0 .7.5 1.8.9-6.2 2.6-14 .2-9.3-1.6ZM11.7 19.3s-1.4 1 .7 1.2c2.7.3 4.8.3 8.5-.4 0 0 .5.5 1.3.8-7.4 2.2-15.6.2-10.5-1.6Z"
          fill="#5382A1"
        />
        <path
          d="M17.3 14.3c1.5 1.7-.4 3.2-.4 3.2s3.8-2 2.1-4.4c-1.6-2.3-2.9-3.4 3.9-7.3 0 0-10.7 2.7-5.6 8.5Z"
          fill="#E76F00"
        />
        <path
          d="M25.6 25.5s.9.7-1 1.3c-3.6 1.1-14.9 1.4-18 .04-1.1-.5 1-1.2 1.7-1.3.7-.2 1.1-.2 1.1-.2-1.3-.9-8.3 1.8-3.6 2.6 13 2.1 23.7-.9 19.8-2.44Z"
          fill="#5382A1"
        />
        <path
          d="M13 15.6s-5.7 1.4-2 1.9c1.5.2 4.6.2 7.5-.1 2.3-.2 4.7-.7 4.7-.7s-.8.3-1.4.7c-5.7 1.5-16.8.8-13.6-.7 2.7-1.3 4.8-1.1 4.8-1.1ZM19 4.5s3.2 3.2-3 8.1c-5 4-1.1 6.2 0 8.8-2.9-2.6-5-4.9-3.6-7 2.1-3.1 7.9-4.7 6.6-9.9Z"
          fill="#E76F00"
        />
      </svg>
    ),
  },
  {
    name: 'Spring Boot',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          d="M16 3 4.8 9.5v13L16 29l11.2-6.5v-13L16 3Z"
          fill="#6DB33F"
        />
        <rect x="14.7" y="9" width="2.6" height="8" rx="1.3" fill="#FFFFFF" />
        <path
          d="M20.2 11.4a6.4 6.4 0 1 1-8.4 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Angular',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path d="M16 3 4 7.3l1.8 15.8L16 29l10.2-5.9L28 7.3 16 3Z" fill="#DD0031" />
        <path d="M16 3v26l10.2-5.9L28 7.3 16 3Z" fill="#C3002F" />
        <path
          d="M16 7.5 9.2 22.8h2.6l1.4-3.4h5.6l1.4 3.4h2.6L16 7.5Zm1.9 9.7h-3.8L16 12.6l1.9 4.6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Laravel',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
        <path
          d="M6 8.5 11 5.6l5 2.9v5.8l4.8-2.8 5 2.9v5.8l-9.8 5.7-10-5.8V8.5Z"
          stroke="#FF2D20"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M6 8.5 11 11.4v8.7l5 2.9 9.8-5.7M11 11.4l5-2.9M16 14.3l5 2.9 4.8-2.8"
          stroke="#FF2D20"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'PHP',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="14" ry="8.5" fill="#777BB4" />
        <text
          x="16"
          y="19.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="system-ui, sans-serif"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="3" fill="#F7DF1E" />
        <text
          x="21.2"
          y="24.5"
          textAnchor="middle"
          fill="#1A1A1A"
          fontSize="14.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'HTML5',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path d="M5 4h22l-2 21.5L16 28l-9-2.5L5 4Z" fill="#E34F26" />
        <path d="M16 6v20.1l7.2-2L24.8 6H16Z" fill="#EF652A" />
        <path
          d="M16 12.6H9.9l.4 3.5H16v3.4h-5.3l.3 3.1 5 1.4 5-1.4.6-6.5H16v-3.5h6l.3-3.4H16v3.4Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path d="M5 4h22l-2 21.5L16 28l-9-2.5L5 4Z" fill="#1572B6" />
        <path d="M16 6v20.1l7.2-2L24.8 6H16Z" fill="#33A9DC" />
        <path
          d="M16 9.2H9.6l.3 3.3H16v3.3h-4.9l.3 3.1 4.6 1.3 4.6-1.3.7-6.4H16V9.2h6.3l-.3-3H16"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          d="M16 9c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1-2.7-1.9C21 10.6 19.4 9 16 9ZM9 17.4c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3Z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
  {
    name: 'Bootstrap',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="4" width="26" height="24" rx="5.5" fill="#7952B3" />
        <text
          x="16"
          y="22.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          B
        </text>
      </svg>
    ),
  },
  {
    name: 'MySQL',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="9" rx="10" ry="4" stroke="#00758F" strokeWidth="2.2" />
        <path
          d="M6 9v14c0 2.2 4.5 4 10 4s10-1.8 10-4V9"
          stroke="#00758F"
          strokeWidth="2.2"
        />
        <path d="M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4" stroke="#F29111" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="7" fill="#336791" />
        <path
          d="M16 8.5c-4.1 0-6.8 2.8-6.8 6.8 0 3.2 1.7 5.7 4.2 6.5l-.4 3.4 2.7-1.6c.4.1.8.1 1.2.1 4.1 0 6.8-2.8 6.8-6.8 0-4.9-3.1-8.4-7.7-8.4Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="13.5" cy="14" r="1.2" fill="#FFFFFF" />
        <circle cx="18.6" cy="14" r="1.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'ServiceNow',
    render: () => <ServiceNowMark className="h-7 w-7" />,
  },
  {
    name: 'Git',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          d="M27.3 14.6 17.4 4.7a2 2 0 0 0-2.8 0L12.3 7l3 3a2.4 2.4 0 0 1 3 3l2.9 2.9a2.4 2.4 0 1 1-1.4 1.4l-2.7-2.7v7.1a2.4 2.4 0 1 1-2-.1v-7.2a2.4 2.4 0 0 1-1.3-3.1l-2.9-2.9-6.2 6.2a2 2 0 0 0 0 2.8l9.9 9.9a2 2 0 0 0 2.8 0l9.9-9.9a2 2 0 0 0 0-2.8Z"
          fill="#F05032"
        />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    render: () => <GitHubLogo className="h-7 w-7 text-navy-900 dark:text-white" />,
  },
  {
    name: 'Postman',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#FF6C37" />
        <path
          d="m22.2 10.6-7.7 7.7 2.4 2.4 5.3-10.1Zm-11.1 9.1 3.6 3.6-1.8 1.8-1.8-5.4Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Figma',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path d="M12 28a4 4 0 0 0 4-4v-4h-4a4 4 0 0 0 0 8Z" fill="#0ACF83" />
        <path d="M8 16a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4Z" fill="#A259FF" />
        <path d="M8 8a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4Z" fill="#F24E1E" />
        <path d="M16 4h4a4 4 0 0 1 0 8h-4V4Z" fill="#FF7262" />
        <circle cx="20" cy="16" r="4" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: 'Maven',
    render: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="4" width="26" height="24" rx="5" fill="#C71A36" />
        <path
          d="M8.5 22V10h3l4.5 7 4.5-7h3v12h-2.8v-7.5L16 21l-4.7-6.5V22H8.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
];
