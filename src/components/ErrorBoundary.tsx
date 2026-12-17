import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Ocurrió un error inesperado al renderizar la interfaz.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, info);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0D0D0D] text-[#F5F0E8] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#1F1F1F] border border-[#C8A45C]/35 rounded-2xl p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3A] mb-3">
              Recuperación de sesión
            </p>
            <h1 className="font-display text-2xl font-extrabold mb-3">
              Algo interrumpió esta vista
            </h1>
            <p className="text-sm text-[#B8B2A6] mb-6 leading-relaxed">
              No perdiste tu progreso guardado. Recarga la vista para continuar operando con normalidad.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-sm hover:opacity-90 transition cursor-pointer"
            >
              Recargar aplicación
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
