import React from 'react';
import { AlertCircle, RefreshCw, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  handleRetry = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <div className="surface-card mx-auto max-w-xl p-6 text-center sm:p-8" role="alert">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
            <AlertCircle className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-ink">화면을 불러오지 못했습니다</h2>
          <p className="mt-2 text-sm leading-6 text-muted">일시적인 로딩 문제일 수 있습니다. 다시 시도하거나 페이지를 새로고침해 주세요.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button onClick={this.handleRetry} className="primary-button">
              <RotateCcw className="h-4 w-4" />다시 시도
            </button>
            <button onClick={() => window.location.reload()} className="secondary-button">
              <RefreshCw className="h-4 w-4" />새로고침
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
