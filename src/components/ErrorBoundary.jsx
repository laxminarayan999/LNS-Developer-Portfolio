import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'An unexpected error occurred.' };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('LNS ErrorBoundary:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-lns grid min-h-[70vh] place-items-center py-24">
          <div className="glass-card max-w-lg p-8 text-center">
            <p className="font-mono-lns text-xs tracking-[0.2em] text-[var(--purple-accent)]">
              RUNTIME RECOVERY
            </p>
            <h1 className="mt-4 font-display text-2xl font-bold">
              Something went wrong on this view
            </h1>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.hash = '#/';
              }}
              className="btn-lns btn-primary mt-6"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
