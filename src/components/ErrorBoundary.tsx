import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '2rem',
          background: '#1e293b',
          color: '#f1f5f9',
          borderRadius: '1rem',
          margin: '2rem',
        }}>
          <h1 style={{ color: '#ef4444', marginBottom: '1rem' }}>發生錯誤</h1>
          <p style={{ marginBottom: '1rem' }}>
            很抱歉，應用程序遇到了錯誤。
          </p>
          {this.state.error && (
            <pre style={{
              background: '#0f172a',
              padding: '1rem',
              borderRadius: '0.5rem',
              overflow: 'auto',
              fontSize: '0.875rem',
            }}>
              {this.state.error.message}
            </pre>
          )}
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1.5rem',
              background: '#0ea5e9',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            重新載入頁面
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
