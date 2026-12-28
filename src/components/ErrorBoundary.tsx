import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Empêche un écran blanc en production si une erreur inattendue survient dans un composant.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Erreur interceptée pour afficher l'écran de repli
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-[#050b16] px-6 text-center text-white">
          <div className="max-w-md rounded-2xl border border-white/15 bg-white/[0.04] p-8">
            <p className="font-mono text-xs text-gold-400">Ilham Elharchaouy</p>
            <h1 className="mt-2 font-display text-2xl font-semibold">
              Une erreur est survenue
            </h1>
            <p className="mt-3 text-sm text-slate-300">
              Veuillez recharger la page pour afficher à nouveau le portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Recharger la page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
