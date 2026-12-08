import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let friendly = error.message || 'An unexpected error occurred.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string; path?: string };
      if (parsed && parsed.error) {
        if (parsed.error.includes('Quota exceeded')) {
          friendly =
            'Firestore daily free-tier quota has been reached. Quota resets at midnight Pacific Time.';
        } else if (parsed.error.includes('permission') || parsed.error.includes('PERMISSION_DENIED')) {
          friendly = `Access restricted while performing ${parsed.operationType || 'a database operation'} on ${parsed.path || 'the requested record'}. Please verify your account role or sign in again.`;
        } else {
          friendly = parsed.error;
        }
      }
    } catch {
      // Keep raw message
    }
    return { hasError: true, message: friendly };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('AYUSH Universe ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-surface border border-line rounded-2xl p-8 shadow-sm">
            <p className="text-xs font-mono tracking-wider text-red-600 dark:text-red-400 mb-2">
              Application Recovery
            </p>
            <h1 className="text-2xl font-display font-bold text-ink mb-3">
              Something interrupted this academic workspace
            </h1>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer"
            >
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
